import { useEffect, useRef, useState } from 'react';
import { Github, Globe, Heart, Linkedin, Music2, Send, Twitter, Youtube } from 'lucide-react';

export const SOCIAL_META = [
  { key: 'github', label: 'GitHub', icon: Github },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'telegram', label: 'Telegram', icon: Send },
  { key: 'facebook', label: 'Facebook', icon: Globe },
  { key: 'tiktok', label: 'TikTok', icon: Music2 },
  { key: 'inLove', label: 'In Love', icon: Heart },
  { key: 'youtube', label: 'YouTube', icon: Youtube },
  { key: 'twitter', label: 'Twitter', icon: Twitter },
  { key: 'dribbble', label: 'Dribbble', icon: Globe },
  { key: 'behance', label: 'Behance', icon: Globe },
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
