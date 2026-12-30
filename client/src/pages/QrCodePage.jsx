import { useEffect, useState } from 'react';
import { Copy, Download, ExternalLink, QrCode, Share2, Sparkles, Type, User } from 'lucide-react';
import { engagementService } from '../services/engagementService.js';
import { profileService } from '../services/profileService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { getInitials } from '../components/layouts/layoutUtils.jsx';
import { getShareUrl } from '../utils/shareUrl.js';
import { Button, Card, FormField, LoadingState, PageHeader } from '../components/ui/index.js';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    if (/^https?:\/\//i.test(src)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth, maxLines = 3) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

export function QrCodePage() {
  const [qr, setQr] = useState(null);
  const [profile, setProfile] = useState(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(true);
  const [exportingCard, setExportingCard] = useState(false);
  const { addToast } = useToastStore();

  useEffect(() => {
    Promise.all([engagementService.getQrData(), profileService.getMe()])
      .then(([qrData, profileData]) => {
        setQr(qrData);
        setProfile(profileData);
        setCaption(
          profileData?.bio?.trim() ||
            'Scan this QR code to view my portfolio, projects, certificates, and resume.',
        );
      })
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  const shareUrl = getShareUrl(profile?.username || qr?.username) || qr?.publicUrl || '';

  function copyUrl() {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl);
    addToast({ type: 'success', message: 'Share link copied (includes Telegram/Social preview)' });
  }

  async function sharePortfolio() {
    if (!shareUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile?.fullName || 'Portfolio'} — PortfolioHub`,
          text: caption,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    copyUrl();
  }

  async function downloadBrandedCard() {
    if (!qr?.pngDataUrl) return;
    setExportingCard(true);
    try {
      const W = 800;
      const H = 1040;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Obsidian background
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, '#090a0f');
      bgGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Ambient glow blobs
      const glow1 = ctx.createRadialGradient(140, 120, 10, 140, 120, 320);
      glow1.addColorStop(0, 'rgba(99, 102, 241, 0.28)');
      glow1.addColorStop(1, 'rgba(99, 102, 241, 0)');
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, W, H);

      const glow2 = ctx.createRadialGradient(660, 860, 10, 660, 860, 340);
      glow2.addColorStop(0, 'rgba(34, 211, 238, 0.22)');
      glow2.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, W, H);

      // Card container
      drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 36);
      ctx.fillStyle = 'rgba(20, 23, 34, 0.94)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.stroke();

      // Top gradient accent strip
      ctx.save();
      drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 36);
      ctx.clip();
      const topBar = ctx.createLinearGradient(48, 48, W - 48, 48);
      topBar.addColorStop(0, '#6366f1');
      topBar.addColorStop(0.5, '#22d3ee');
      topBar.addColorStop(1, '#a855f7');
      ctx.fillStyle = topBar;
      ctx.fillRect(48, 48, W - 96, 8);
      ctx.restore();

      // User avatar
      const avatarX = W / 2;
      const avatarY = 148;
      const avatarR = 54;
      const ringGrad = ctx.createLinearGradient(avatarX - avatarR, avatarY - avatarR, avatarX + avatarR, avatarY + avatarR);
      ringGrad.addColorStop(0, '#22d3ee');
      ringGrad.addColorStop(1, '#6366f1');
      ctx.beginPath();
      ctx.arc(avatarX, avatarY, avatarR + 4, 0, Math.PI * 2);
      ctx.fillStyle = ringGrad;
      ctx.fill();

      let avatarDrawn = false;
      if (profile?.profilePhotoUrl) {
        try {
          const avatarImg = await loadImage(profile.profilePhotoUrl);
          ctx.save();
          ctx.beginPath();
          ctx.arc(avatarX, avatarY, avatarR, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(avatarImg, avatarX - avatarR, avatarY - avatarR, avatarR * 2, avatarR * 2);
          ctx.restore();
          avatarDrawn = true;
        } catch {
          avatarDrawn = false;
        }
      }
      if (!avatarDrawn) {
        ctx.beginPath();
        ctx.arc(avatarX, avatarY, avatarR, 0, Math.PI * 2);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
        ctx.fillStyle = '#67e8f9';
        ctx.font = 'bold 34px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(getInitials(profile?.fullName), avatarX, avatarY + 2);
      }

      // Full Name & Title
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 36px system-ui, sans-serif';
      ctx.fillText(profile?.fullName || 'Portfolio Owner', W / 2, 250);

      if (profile?.professionalTitle) {
        ctx.fillStyle = '#38bdf8';
        ctx.font = '600 22px system-ui, sans-serif';
        ctx.fillText(profile.professionalTitle, W / 2, 286);
      }

      // Description / caption
      ctx.fillStyle = '#94a3b8';
      ctx.font = '400 20px system-ui, sans-serif';
      const lines = wrapText(ctx, caption, W - 180, 2);
      lines.forEach((line, idx) => {
        ctx.fillText(line, W / 2, 328 + idx * 28);
      });

      // QR White Frame
      const qrBoxSize = 420;
      const qrBoxX = (W - qrBoxSize) / 2;
      const qrBoxY = 400;
      drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 28);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      const qrImg = await loadImage(qr.pngDataUrl);
      ctx.drawImage(qrImg, qrBoxX + 24, qrBoxY + 24, qrBoxSize - 48, qrBoxSize - 48);

      // Footer info
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 20px system-ui, sans-serif';
      ctx.fillText('SCAN TO VIEW MY PORTFOLIO', W / 2, 875);

      ctx.fillStyle = '#67e8f9';
      ctx.font = '500 18px monospace';
      ctx.fillText(qr.publicUrl || '', W / 2, 912);

      ctx.fillStyle = '#64748b';
      ctx.font = '500 15px system-ui, sans-serif';
      ctx.fillText('Powered by PortfolioHub', W / 2, 954);

      const link = document.createElement('a');
      link.download = `${profile?.username || 'portfolio'}-qr-card.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      addToast({ type: 'success', message: 'Shareable QR Card downloaded' });
    } catch {
      addToast({ type: 'error', message: 'Could not generate QR card image' });
    } finally {
      setExportingCard(false);
    }
  }

  if (loading) {
    return <LoadingState label="Generating your QR code..." />;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader
        title="Portfolio QR Code"
        description="Share a branded QR card with your photo, title, and description so anyone instantly knows what it links to."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 items-start">
        {/* Shareable Branded QR Card Preview */}
        <Card padding="p-0" className="overflow-hidden border-slate-700/80 shadow-2xl">
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500" />
          <div className="p-6 sm:p-8 flex flex-col items-center text-center space-y-5 bg-gradient-to-b from-slate-900/90 to-slate-950">
            <div className="flex flex-col items-center space-y-3">
              <div className="h-20 w-20 rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 to-indigo-500 shadow-lg shadow-indigo-500/20">
                {profile?.profilePhotoUrl ? (
                  <img
                    src={profile.profilePhotoUrl}
                    alt={profile.fullName}
                    className="h-full w-full rounded-full object-cover bg-slate-900"
                  />
                ) : (
                  <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center text-xl font-bold text-cyan-300">
                    {profile?.fullName ? getInitials(profile.fullName) : <User className="h-8 w-8" />}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <h2 className="text-xl font-bold text-white">{profile?.fullName || 'Portfolio Owner'}</h2>
                {profile?.professionalTitle && (
                  <p className="text-sm font-medium text-cyan-400">{profile.professionalTitle}</p>
                )}
                <p className="text-xs text-slate-400 font-mono">@{profile?.username || qr?.username}</p>
              </div>

              {caption && (
                <p className="text-sm text-slate-300 max-w-sm leading-relaxed line-clamp-3">{caption}</p>
              )}
            </div>

            {qr?.pngDataUrl ? (
              <div className="rounded-2xl bg-white p-3.5 shadow-xl ring-1 ring-white/20">
                <img src={qr.pngDataUrl} alt="Portfolio QR Code" className="h-52 w-52 object-contain" />
              </div>
            ) : (
              <QrCode className="h-24 w-24 text-slate-600" />
            )}

            <div className="space-y-1 pt-1">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                Scan to view my portfolio
              </p>
              <p className="text-xs font-mono text-cyan-300 break-all">{qr?.publicUrl}</p>
            </div>
          </div>
        </Card>

        {/* Controls & Downloads */}
        <Card className="space-y-5">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-white">Customize & Share</h3>
            <p className="text-xs text-slate-400">
              Update the description shown on your QR card, then download the full card image or raw QR.
            </p>
          </div>

          <FormField label="QR Card Description" icon={Type}>
            <textarea
              rows={3}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="e.g. Scan to explore my projects, certificates, and CV."
              className="ph-input"
            />
          </FormField>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-300">Share Link (Telegram / Social Preview)</p>
            <div className="w-full flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5">
              <span className="text-xs sm:text-sm text-slate-300 truncate flex-1 font-mono">
                {shareUrl}
              </span>
              <Button variant="ghost" size="sm" onClick={copyUrl}>
                <Copy className="h-3.5 w-3.5" /> Copy
              </Button>
            </div>
            <p className="text-[11px] text-slate-400">
              Send this link on Telegram or Messenger so your name, bio, and cover card appear automatically.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            <Button className="w-full" onClick={downloadBrandedCard} loading={exportingCard}>
              <Download className="h-4 w-4" /> Download Shareable QR Card (PNG)
            </Button>

            <div className="grid grid-cols-2 gap-2.5">
              <Button variant="secondary" onClick={() => engagementService.downloadQr('png')}>
                <Download className="h-4 w-4" /> Raw QR (PNG)
              </Button>
              <Button variant="secondary" onClick={() => engagementService.downloadQr('svg')}>
                <Download className="h-4 w-4" /> Raw QR (SVG)
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Button variant="ghost" onClick={sharePortfolio}>
                <Share2 className="h-4 w-4" /> Share Link
              </Button>
              {qr?.publicUrl && (
                <a
                  href={qr.publicUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" /> Open Page
                </a>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
