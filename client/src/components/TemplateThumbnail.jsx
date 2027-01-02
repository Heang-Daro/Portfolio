import { useEffect, useRef, useState } from 'react';
import { PortfolioRenderer } from './PortfolioRenderer.jsx';
import { SAMPLE_CONTENT } from '../data/samplePortfolio.js';

const CANVAS_WIDTH = 1280;
const CANVAS_HEIGHT = 720;

export function TemplateThumbnail({ theme }) {
  const frameRef = useRef(null);
  const [scale, setScale] = useState(0.35);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;

    const updateScale = () => {
      const width = frame.getBoundingClientRect().width;
      setScale(Math.min(width / CANVAS_WIDTH, 1));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const samplePortfolio = {
    themeSlug: theme.slug,
    themeSettings: {
      colors: theme.defaultColors,
      typography: theme.defaultTypography,
      sectionOrder: ['about', 'skills', 'certificates', 'projects', 'experience', 'education'],
      sectionVisibility: {
        about: true,
        skills: true,
        certificates: true,
        projects: true,
        experience: true,
        education: true,
        contact: false,
      },
    },
  };

  return (
    <div
      ref={frameRef}
      className="ph-template-preview relative aspect-video w-full overflow-hidden rounded-xl border select-none"
      style={{
        backgroundColor: theme.defaultColors?.background || '#101828',
        borderColor: 'rgba(255,255,255,.12)',
      }}
      aria-label={`${theme.name} template preview`}
    >
      <div
        className="absolute left-0 top-0 origin-top-left pointer-events-none"
        style={{
          width: CANVAS_WIDTH,
          height: CANVAS_HEIGHT,
          transform: `scale(${scale})`,
        }}
      >
        <div style={{ width: CANVAS_WIDTH, minHeight: CANVAS_HEIGHT, overflow: 'hidden' }}>
          <PortfolioRenderer
            profile={SAMPLE_CONTENT.profile}
            portfolio={samplePortfolio}
            education={SAMPLE_CONTENT.education}
            experience={SAMPLE_CONTENT.experience}
            skills={SAMPLE_CONTENT.skills}
            certificates={SAMPLE_CONTENT.certificates}
            projects={SAMPLE_CONTENT.projects}
            disableReveal
          />
        </div>
      </div>
      <div className="ph-template-preview__overlay absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-2">
        <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-white/80">
          Live layout preview
        </span>
        <span className="text-[10px] text-white/60">16:9</span>
      </div>
    </div>
  );
}
