// Demo content used to showcase themes (template thumbnails and the "Sample data"
// mode of the theme preview). Shape matches what the API returns for a portfolio.

export const SAMPLE_PROFILE = {
  fullName: 'Alex Rivera',
  username: 'alexrivera',
  professionalTitle: 'Product Designer & Full-Stack Engineer',
  location: 'San Francisco, CA',
  bio: 'I design and build thoughtful digital products, combining clear visual systems with reliable engineering. Currently crafting calm, accessible fintech experiences.',
  profilePhotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&h=240&fit=crop&crop=faces',
  website: 'https://example.com',
  publicEmail: 'hello@alexrivera.dev',
  emailVisible: true,
  languages: ['English', 'Spanish'],
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    dribbble: 'https://dribbble.com',
    twitter: 'https://twitter.com',
  },
};

export const SAMPLE_EXPERIENCE = [
  {
    _id: 'sample-exp-1',
    position: 'Senior Product Engineer',
    company: 'Northstar Studio',
    employmentType: 'Full-time',
    location: 'San Francisco, CA',
    startDate: '2023-02-01',
    isCurrent: true,
    description: 'Leading the product design system and building accessible experiences for high-growth digital products used by 2M+ people.',
  },
  {
    _id: 'sample-exp-2',
    position: 'Product Designer',
    company: 'Forma Labs',
    employmentType: 'Full-time',
    location: 'Remote',
    startDate: '2021-06-01',
    endDate: '2023-01-01',
    description: 'Created cohesive web experiences across research, prototyping, and frontend implementation for B2B SaaS clients.',
  },
  {
    _id: 'sample-exp-3',
    position: 'Frontend Developer Intern',
    company: 'Brightline Agency',
    employmentType: 'Internship',
    location: 'Oakland, CA',
    startDate: '2020-06-01',
    endDate: '2021-05-01',
    description: 'Shipped responsive marketing sites and reusable UI components in React for agency clients.',
  },
];

export const SAMPLE_EDUCATION = [
  {
    _id: 'sample-edu-1',
    degree: 'B.Sc. Computer Science',
    fieldOfStudy: 'Human-Computer Interaction',
    institution: 'University of California',
    startDate: '2017-09-01',
    endDate: '2021-06-01',
    description: 'Graduated with honors. Capstone on accessible data visualization.',
  },
  {
    _id: 'sample-edu-2',
    degree: 'UX Design Certificate',
    fieldOfStudy: 'Interaction Design',
    institution: 'Design Academy Online',
    startDate: '2020-01-01',
    endDate: '2020-08-01',
  },
];

export const SAMPLE_SKILLS = [
  { _id: 's1', name: 'React & TypeScript', category: 'Frontend', proficiencyLevel: 'Expert', yearsOfExperience: 6 },
  { _id: 's2', name: 'Node.js & APIs', category: 'Backend', proficiencyLevel: 'Advanced', yearsOfExperience: 5 },
  { _id: 's3', name: 'Product Design', category: 'Design', proficiencyLevel: 'Advanced', yearsOfExperience: 5 },
  { _id: 's4', name: 'Figma', category: 'Design', proficiencyLevel: 'Expert', yearsOfExperience: 6 },
  { _id: 's5', name: 'PostgreSQL', category: 'Data', proficiencyLevel: 'Advanced', yearsOfExperience: 4 },
  { _id: 's6', name: 'Tailwind CSS', category: 'Frontend', proficiencyLevel: 'Expert', yearsOfExperience: 4 },
  { _id: 's7', name: 'Design Systems', category: 'Design', proficiencyLevel: 'Advanced', yearsOfExperience: 4 },
  { _id: 's8', name: 'Cloud & DevOps', category: 'Backend', proficiencyLevel: 'Intermediate', yearsOfExperience: 3 },
];

export const SAMPLE_CERTIFICATES = [
  {
    _id: 'sample-cert-1',
    title: 'Full-Stack Web Engineering',
    issuer: 'Royal University of Phnom Penh',
    issueDate: '2025-07-01',
    credentialUrl: 'https://example.com',
    description: 'Completed full-stack web architecture, REST APIs, and database systems.',
  },
  {
    _id: 'sample-cert-2',
    title: 'Google UX Design Professional',
    issuer: 'Google',
    issueDate: '2024-03-01',
    credentialUrl: 'https://example.com',
    description: 'User research, wireframing, prototyping, and usability testing.',
  },
  {
    _id: 'sample-cert-3',
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    issueDate: '2023-10-01',
    description: 'Foundational cloud concepts, security, and core AWS services.',
  },
];

export const SAMPLE_PROJECTS = [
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
  {
    _id: 'sample-proj-4',
    title: 'Pulse Analytics',
    description: 'Real-time dashboard that turns product metrics into clear, actionable insights for teams.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=700&fit=crop',
    technologies: ['React', 'D3.js', 'PostgreSQL'],
    isFeatured: false,
    liveDemoUrl: 'https://example.com',
  },
];

export const SAMPLE_CONTENT = {
  profile: SAMPLE_PROFILE,
  education: SAMPLE_EDUCATION,
  experience: SAMPLE_EXPERIENCE,
  skills: SAMPLE_SKILLS,
  certificates: SAMPLE_CERTIFICATES,
  projects: SAMPLE_PROJECTS,
};

/** True when the user's own content is too sparse to judge how a theme looks. */
export function isContentSparse(content) {
  if (!content) return true;
  const sections = [content.experience, content.education, content.skills, content.projects];
  const filled = sections.filter((items) => Array.isArray(items) && items.length > 0).length;
  return !content.profile?.fullName || !content.profile?.bio || filled < 2;
}
