import { useEffect, useRef, useState } from 'react';
import { PortfolioRenderer } from './PortfolioRenderer.jsx';

const CANVAS_WIDTH = 1280;
const CANVAS_HEIGHT = 720;

const SAMPLE_PROFILE = {
  fullName: 'Alex Rivera',
  username: 'alexrivera',
  professionalTitle: 'Product Designer & Full-Stack Engineer',
  location: 'San Francisco, CA',
  bio: 'I design and build thoughtful digital products, combining clear visual systems with reliable engineering.',
  profilePhotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&h=240&fit=crop&crop=faces',
  website: 'https://example.com',
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    dribbble: 'https://dribbble.com',
  },
};

const SAMPLE_EDUCATION = [
  {
    _id: 'sample-edu-1',
    degree: 'B.Sc. Computer Science',
    fieldOfStudy: 'Human-Computer Interaction',
    institution: 'University of California',
    startDate: '2018-09-01',
    endDate: '2022-06-01',
  },
];

const SAMPLE_EXPERIENCE = [
  {
    _id: 'sample-exp-1',
    position: 'Senior Product Engineer',
    company: 'Northstar Studio',
    employmentType: 'Full-time',
    startDate: '2023-02-01',
    isCurrent: true,
    description: 'Leading product design systems and building accessible experiences for high-growth digital products.',
  },
  {
    _id: 'sample-exp-2',
    position: 'Product Designer',
    company: 'Forma Labs',
    employmentType: 'Full-time',
    startDate: '2021-06-01',
    endDate: '2023-01-01',
    description: 'Created cohesive web experiences across research, prototyping, and frontend implementation.',
  },
];

const SAMPLE_SKILLS = [
  { _id: 's1', name: 'React & TypeScript', category: 'Frontend', proficiencyLevel: 'Expert', yearsOfExperience: 6 },
  { _id: 's2', name: 'Node.js & APIs', category: 'Backend', proficiencyLevel: 'Advanced', yearsOfExperience: 5 },
  { _id: 's3', name: 'Product Design', category: 'Design', proficiencyLevel: 'Advanced', yearsOfExperience: 5 },
  { _id: 's4', name: 'PostgreSQL', category: 'Data', proficiencyLevel: 'Advanced', yearsOfExperience: 4 },
];

const SAMPLE_CERTIFICATES = [
  {
    _id: 'sample-cert-1',
    title: 'Full-Stack Web Engineering',
    issuer: 'Royal University of Phnom Penh',
    issueDate: '2025-07-01',
    description: 'Completed full-stack web architecture, REST APIs, and database systems.',
  },
];

const SAMPLE_PROJECTS = [
  {
    _id: 'sample-proj-1',
    title: 'Aster — Digital Banking',
    description: 'A calm, intuitive banking experience built around clarity, trust, and everyday financial tools.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=700&fit=crop',
    technologies: ['React', 'TypeScript', 'Design System'],
    isFeatured: true,
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
  },
  {
    _id: 'sample-proj-2',
    title: 'Forma Design System',
    description: 'A scalable component library and visual language for a growing product team.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200&h=700&fit=crop',
    technologies: ['Figma', 'React', 'Storybook'],
    isFeatured: false,
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
  },
  {
    _id: 'sample-proj-3',
    title: 'Fieldnotes',
    description: 'A focused workspace for collecting ideas, research, and creative references.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1455390582262-044cadaa277a?w=1200&h=700&fit=crop',
    technologies: ['Next.js', 'Node.js'],
    isFeatured: false,
    githubUrl: 'https://github.com',
  },
];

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
            profile={SAMPLE_PROFILE}
            portfolio={samplePortfolio}
            education={SAMPLE_EDUCATION}
            experience={SAMPLE_EXPERIENCE}
            skills={SAMPLE_SKILLS}
            certificates={SAMPLE_CERTIFICATES}
            projects={SAMPLE_PROJECTS}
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
