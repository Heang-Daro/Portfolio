import { lookup } from 'node:dns/promises';
import net from 'node:net';

function isPrivateIp(ip) {
  if (!net.isIP(ip)) return true;
  if (ip === '127.0.0.1' || ip === '::1' || ip === '0.0.0.0') return true;
  if (ip.startsWith('10.') || ip.startsWith('192.168.') || ip.startsWith('169.254.')) return true;
  if (ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe80:')) return true;
  const parts = ip.split('.').map(Number);
  if (parts.length === 4 && parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  return false;
}

async function assertPublicHttpUrl(rawUrl) {
  const parsed = new URL(rawUrl);
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error('Only http and https URLs are allowed');
  }
  const hostname = parsed.hostname.toLowerCase();
  if (hostname === 'localhost' || hostname.endsWith('.local') || hostname.endsWith('.internal')) {
    throw new Error('Private or local hostnames are not allowed');
  }
  if (net.isIP(hostname)) {
    if (isPrivateIp(hostname)) throw new Error('Private IP addresses are not allowed');
    return parsed;
  }
  const resolved = await lookup(hostname);
  if (isPrivateIp(resolved.address)) {
    throw new Error('Resolved to a private IP address');
  }
  return parsed;
}

function extractMetaContent(html, keys) {
  for (const key of keys) {
    const patterns = [
      new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`, 'i'),
      new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`, 'i'),
    ];
    for (const regex of patterns) {
      const match = html.match(regex);
      if (match?.[1]) {
        return match[1]
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .trim();
      }
    }
  }
  return '';
}

function extractHtmlTitle(html) {
  const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return match?.[1]?.trim() || '';
}

export async function fetchLinkPreview(rawUrl) {
  const parsedUrl = await assertPublicHttpUrl(rawUrl);

  const response = await fetch(parsedUrl.toString(), {
    method: 'GET',
    redirect: 'follow',
    signal: AbortSignal.timeout(5000),
    headers: {
      'User-Agent': 'PortfolioHubBot/1.0 (+https://portfoliohub.example)',
      Accept: 'text/html,application/xhtml+xml',
    },
  });

  if (!response.ok) {
    throw new Error(`Target returned status ${response.status}`);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
    return {
      title: parsedUrl.hostname,
      description: '',
      imageUrl: '',
      siteName: parsedUrl.hostname,
    };
  }

  const text = await response.text();
  const headSlice = text.slice(0, 120000);

  const rawImage = extractMetaContent(headSlice, [
    'og:image:secure_url',
    'og:image',
    'twitter:image:src',
    'twitter:image',
  ]);

  let imageUrl = '';
  if (rawImage) {
    try {
      const resolvedImg = new URL(rawImage, parsedUrl).toString();
      if (/^https?:\/\//i.test(resolvedImg)) {
        imageUrl = resolvedImg;
      }
    } catch {
      imageUrl = '';
    }
  }

  return {
    title: extractMetaContent(headSlice, ['og:title', 'twitter:title']) || extractHtmlTitle(headSlice),
    description: extractMetaContent(headSlice, ['og:description', 'twitter:description', 'description']),
    imageUrl,
    siteName: extractMetaContent(headSlice, ['og:site_name']) || parsedUrl.hostname,
  };
}
