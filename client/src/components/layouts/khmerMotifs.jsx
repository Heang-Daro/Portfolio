import { useId } from 'react';
import { formatMonthYear } from './layoutUtils.jsx';

// Shared Khmer-inspired decorative elements and bilingual labels for the
// Angkor Heritage, Royal Silk and Lotus Pond themes.

export const KHMER_DISPLAY_FONT = "'Moul', 'Noto Serif Khmer', serif";
export const KHMER_TEXT_FONT = "'Kantumruy Pro', 'Battambang', system-ui, sans-serif";

export const KHMER_LABELS = {
  about: { km: 'អំពីខ្ញុំ', en: 'About' },
  experience: { km: 'បទពិសោធន៍ការងារ', en: 'Experience' },
  education: { km: 'ការសិក្សា', en: 'Education' },
  skills: { km: 'ជំនាញ', en: 'Skills' },
  certificates: { km: 'វិញ្ញាបនបត្រ', en: 'Certificates' },
  projects: { km: 'ស្នាដៃ', en: 'Projects' },
  contact: { km: 'ទំនាក់ទំនង', en: 'Contact' },
};

const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];

/** 12 -> "១២" */
export function toKhmerNumber(value) {
  return String(value).replace(/\d/g, (d) => KHMER_DIGITS[Number(d)]);
}

export function khmerDateRange(start, end, isCurrent = false) {
  const from = formatMonthYear(start);
  const to = isCurrent ? 'Present · បច្ចុប្បន្ន' : formatMonthYear(end);
  if (from && to) return `${from} — ${to}`;
  return from || to;
}

/** Repeating band of flame-like "kbach" leaves, used as a border. */
export function KbachBand({ color, height = 28, className = '', flip = false }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      aria-hidden="true"
      className={`block w-full ${className}`}
      height={height}
      style={flip ? { transform: 'scaleY(-1)' } : undefined}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={`kbach-${id}`} width={height * 1.4} height={height} patternUnits="userSpaceOnUse">
          <g transform={`scale(${height / 28})`}>
            <path
              d="M19.6 26 C10 22 9 12 15 6 C15 11 18 12 19.6 2 C21.2 12 24.2 11 24.2 6 C30.2 12 29.2 22 19.6 26 Z"
              fill={color}
            />
            <path d="M19.6 22 C15.5 19 15.5 14 19.6 10 C23.7 14 23.7 19 19.6 22 Z" fill="none" stroke={color} strokeOpacity=".45" strokeWidth="1.2" />
            <circle cx="3" cy="24" r="2" fill={color} />
            <circle cx="36.2" cy="24" r="2" fill={color} />
            <rect x="0" y="26.6" width="39.2" height="1.4" fill={color} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#kbach-${id})`} />
    </svg>
  );
}

/** Stylised lotus flower. */
export function Lotus({ color, accent, size = 48, className = '' }) {
  const inner = accent || color;
  return (
    <svg aria-hidden="true" viewBox="0 0 64 48" width={size} height={(size * 48) / 64} className={className}>
      <path d="M32 44 C18 44 6 36 2 24 C12 24 22 30 32 44 Z" fill={color} opacity=".55" />
      <path d="M32 44 C46 44 58 36 62 24 C52 24 42 30 32 44 Z" fill={color} opacity=".55" />
      <path d="M32 44 C20 38 14 26 16 12 C24 18 30 28 32 44 Z" fill={color} opacity=".8" />
      <path d="M32 44 C44 38 50 26 48 12 C40 18 34 28 32 44 Z" fill={color} opacity=".8" />
      <path d="M32 44 C24 34 24 16 32 2 C40 16 40 34 32 44 Z" fill={inner} />
    </svg>
  );
}

/** Small centred ornament: line — lotus — line. */
export function KhmerDivider({ color, accent, className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-16 sm:w-24" style={{ background: `linear-gradient(90deg, transparent, ${color})` }} />
      <Lotus color={color} accent={accent} size={30} />
      <span className="h-px w-16 sm:w-24" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
    </div>
  );
}

function towerPath(cx, baseY, width, height) {
  // Bell-shaped prasat tower built from stacked tiers and a lotus-bud finial.
  const tiers = 5;
  const bodyH = height * 0.78;
  let d = '';
  for (let i = 0; i < tiers; i += 1) {
    const w = width * (1 - i * 0.16);
    const y0 = baseY - (bodyH / tiers) * i;
    const y1 = y0 - bodyH / tiers + 1;
    const bulge = w * 0.06;
    d += `M${cx - w / 2} ${y0} L${cx - w / 2 + bulge} ${y1} L${cx + w / 2 - bulge} ${y1} L${cx + w / 2} ${y0} Z `;
  }
  const topY = baseY - bodyH;
  const budW = width * 0.3;
  d += `M${cx - budW / 2} ${topY + 1} Q${cx - budW / 2} ${topY - height * 0.12} ${cx} ${baseY - height} Q${cx + budW / 2} ${topY - height * 0.12} ${cx + budW / 2} ${topY + 1} Z`;
  return d;
}

/** Five-tower temple silhouette with stepped terraces. */
export function TempleSilhouette({ color, className = '', opacity = 1 }) {
  const baseY = 150;
  return (
    <svg aria-hidden="true" viewBox="0 0 600 200" preserveAspectRatio="xMidYMax meet" className={className} style={{ opacity }}>
      <g fill={color}>
        <path d={towerPath(110, baseY, 46, 80)} />
        <path d={towerPath(490, baseY, 46, 80)} />
        <path d={towerPath(190, baseY - 14, 58, 104)} />
        <path d={towerPath(410, baseY - 14, 58, 104)} />
        <path d={towerPath(300, baseY - 24, 78, 140)} />
        <rect x="150" y={baseY - 24} width="300" height="24" />
        <rect x="70" y={baseY} width="460" height="14" />
        <rect x="30" y={baseY + 14} width="540" height="12" />
        <rect x="0" y={baseY + 26} width="600" height="24" />
      </g>
    </svg>
  );
}

/** Bilingual section heading: Khmer display line above an English subtitle. */
export function BilingualTitle({ section, color, subColor, align = 'left', className = '' }) {
  const label = KHMER_LABELS[section] || { km: section, en: section };
  return (
    <div className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      <h2 className="text-2xl sm:text-3xl leading-[1.6]" style={{ fontFamily: KHMER_DISPLAY_FONT, color }}>
        {label.km}
      </h2>
      <p className="text-xs uppercase tracking-[.35em] mt-1" style={{ color: subColor || color, opacity: 0.75 }}>
        {label.en}
      </p>
    </div>
  );
}
