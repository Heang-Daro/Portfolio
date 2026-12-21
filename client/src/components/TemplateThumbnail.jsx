import { PortfolioRenderer } from './PortfolioRenderer.jsx';

const SAMPLE_PROFILE = {
  fullName: 'Alex Rivera',
  username: 'alexrivera',
  professionalTitle: 'Senior Full-Stack Engineer',
  location: 'San Francisco, CA',
  bio: 'Building resilient distributed systems, real-time web applications, and developer-first tooling.',
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
  },
};

const SAMPLE_EXPERIENCE = [
  {
    _id: 'sample-exp-1',
    position: 'Staff Software Engineer',
    company: 'CloudScale',
    employmentType: 'Full-time',
    startDate: '2023-02-01',
    isCurrent: true,
    description: 'Architected real-time collaboration services serving 500k+ monthly active users.',
  },
];

const SAMPLE_SKILLS = [
  { _id: 's1', name: 'React & TypeScript', category: 'Frontend', proficiencyLevel: 'Expert', yearsOfExperience: 6 },
  { _id: 's2', name: 'Node.js & Go', category: 'Backend', proficiencyLevel: 'Advanced', yearsOfExperience: 5 },
  { _id: 's3', name: 'PostgreSQL & Redis', category: 'Data', proficiencyLevel: 'Advanced', yearsOfExperience: 5 },
];

const SAMPLE_PROJECTS = [
  {
    _id: 'sample-proj-1',
    title: 'StreamPulse',
    description: 'Real-time observability dashboard for distributed microservices.',
    technologies: ['React', 'Node.js', 'WebSockets'],
    isFeatured: true,
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
  },
  {
    _id: 'sample-proj-2',
    title: 'DesignKit CLI',
    description: 'Automated design token compiler for web and mobile teams.',
    technologies: ['CLI', 'Tailwind'],
    isFeatured: false,
    githubUrl: 'https://github.com',
  },
];

export function TemplateThumbnail({ theme }) {
  const samplePortfolio = {
    themeSlug: theme.slug,
    themeSettings: {
      colors: theme.defaultColors,
      typography: theme.defaultTypography,
      sectionOrder: ['about', 'skills', 'projects', 'experience'],
      sectionVisibility: {
        about: true,
        skills: true,
        projects: true,
        experience: true,
        education: false,
        contact: false,
      },
    },
  };

  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-lg border border-slate-800 select-none pointer-events-none"
      style={{ backgroundColor: theme.defaultColors?.background || '#09090b' }}
    >
      <div className="origin-top-left scale-[0.34] sm:scale-[0.38] w-[960px]">
        <PortfolioRenderer
          profile={SAMPLE_PROFILE}
          portfolio={samplePortfolio}
          experience={SAMPLE_EXPERIENCE}
          skills={SAMPLE_SKILLS}
          projects={SAMPLE_PROJECTS}
          disableReveal
        />
      </div>
    </div>
  );
}
