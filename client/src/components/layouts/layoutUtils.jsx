import { useEffect, useRef, useState } from 'react';
import {
  BehanceIcon,
  DribbbleIcon,
  FacebookIcon,
  GitHubIcon,
  InLoveIcon,
  LinkedInIcon,
  TelegramIcon,
  TikTokIcon,
  TwitterIcon,
  YouTubeIcon,
} from '../icons/SocialIcons.jsx';

export const SOCIAL_META = [
  { key: 'github', label: 'GitHub', icon: GitHubIcon },
  { key: 'linkedin', label: 'LinkedIn', icon: LinkedInIcon },
  { key: 'telegram', label: 'Telegram', icon: TelegramIcon },
  { key: 'facebook', label: 'Facebook', icon: FacebookIcon },
  { key: 'tiktok', label: 'TikTok', icon: TikTokIcon },
  { key: 'inLove', label: 'In Love', icon: InLoveIcon },
  { key: 'youtube', label: 'YouTube', icon: YouTubeIcon },
  { key: 'twitter', label: 'Twitter', icon: TwitterIcon },
  { key: 'dribbble', label: 'Dribbble', icon: DribbbleIcon },
  { key: 'behance', label: 'Behance', icon: BehanceIcon },
];

export function RevealOnScroll({ children, className = '', disabled = false }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(disabled || typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (visible || !ref.current) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  if (disabled) return <div className={className}>{children}</div>;

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'PH';
  return parts
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function getContrastText(hex, fallback = '#0f172a') {
  if (typeof hex !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(hex)) return fallback;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? '#0f172a' : '#f8fafc';
}

export function formatMonthYear(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function formatDateRange(start, end, isCurrent = false) {
  const from = formatMonthYear(start);
  const to = isCurrent ? 'Present' : formatMonthYear(end);
  if (from && to) return `${from} — ${to}`;
  return from || to;
}
