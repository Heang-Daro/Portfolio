export function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function TelegramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.64 6.8-1.6 7.54c-.12.53-.44.66-.89.41l-2.46-1.82-1.19 1.14c-.13.13-.24.24-.49.24l.18-2.5 4.55-4.11c.2-.18-.04-.27-.3-.1l-5.63 3.54-2.43-.76c-.53-.16-.54-.53.11-.78l9.5-3.66c.44-.16.82.1.65.8Z" />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
    </svg>
  );
}

export function InLoveIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} shrink-0`} aria-hidden="true">
      <defs>
        <mask id="inlove-mono-mask">
          <rect width="64" height="64" fill="#000000" />
          {/* Solid heart base */}
          <path
            d="M32 55c-.8 0-1.6-.3-2.2-.8C16.2 44 8 35.1 8 24.8 8 16.9 14.2 11 22 11c4.3 0 8.1 2 10 5.2C33.9 13 37.7 11 42 11c7.8 0 14 5.9 14 13.8 0 10.3-8.2 19.2-21.8 29.4-.6.5-1.4.8-2.2.8Z"
            fill="#ffffff"
          />
          {/* Cutout: video camera inside left lobe */}
          <rect x="15.5" y="21" width="11.5" height="8.5" rx="2" fill="#000000" />
          <path d="M27.5 23.8 32 21.2v8.1l-4.5-2.6Z" fill="#000000" />
          {/* Cutout ring around bottom-right chat bubble */}
          <circle cx="44" cy="41.5" r="12.5" fill="#000000" />
          {/* Chat bubble body */}
          <circle cx="44" cy="41.5" r="9.2" fill="#ffffff" />
          <path d="M36.5 46.5 34.5 52l6-2Z" fill="#ffffff" />
          {/* Two chat dots */}
          <circle cx="41" cy="41.5" r="1.7" fill="#000000" />
          <circle cx="47" cy="41.5" r="1.7" fill="#000000" />
        </mask>
      </defs>
      <rect width="64" height="64" fill="currentColor" mask="url(#inlove-mono-mask)" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
    </svg>
  );
}

export function TwitterIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26L22.83 21.75h-6.66l-5.22-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}

export function DribbbleIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
      <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
      <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
    </svg>
  );
}

export function BehanceIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 7h-7V5h7v2Zm1.72 10c-.44 1.3-1.84 3-5.11 3-3.1 0-5.41-1.73-5.41-5.67 0-3.83 2.13-5.94 5.31-5.94 3.12 0 5.02 1.81 5.36 4.46.07.51.09 1.19.08 2.14h-7.82c.13 2.1 1.54 2.9 3.04 2.9 1.24 0 2.02-.57 2.4-1.39h2.15v.5Zm-7.65-4h4.91c-.12-1.46-1.01-2.37-2.4-2.37-1.47 0-2.32.89-2.51 2.37ZM8.3 19.67H1V5.33h6.92c3.27 0 4.65 1.77 4.65 3.63 0 1.48-.78 2.6-1.95 3.08 1.55.43 2.46 1.65 2.46 3.43 0 2.46-1.85 4.2-4.78 4.2ZM3.88 11.2h3.3c1.38 0 2.15-.59 2.15-1.69 0-1.15-.79-1.68-2.2-1.68H3.88v3.37Zm0 6h3.67c1.49 0 2.38-.62 2.38-1.92 0-1.31-.9-1.88-2.45-1.88H3.88v3.8Z" />
    </svg>
  );
}
