import { Theme } from './theme.model.js';

export const BUILT_IN_THEMES = [
  {
    slug: 'minimal',
    name: 'Minimal',
    category: 'Anyone',
    description: 'Clean typography and generous whitespace for a distraction-free portfolio.',
    defaultColors: {
      primary: '#18181b',
      background: '#fafafa',
      surface: '#ffffff',
      text: '#27272a',
      accent: '#4f46e5',
    },
    defaultTypography: {
      headingFont: 'Inter',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'modern',
    name: 'Modern',
    category: 'Professional',
    description: 'Sleek dark-slate aesthetic with crisp cards and indigo highlights.',
    defaultColors: {
      primary: '#6366f1',
      background: '#09090b',
      surface: '#18181b',
      text: '#f4f4f5',
      accent: '#38bdf8',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'creative',
    name: 'Creative',
    category: 'Designer',
    description: 'Expressive editorial palette tailored for designers and storytellers.',
    defaultColors: {
      primary: '#ec4899',
      background: '#fffbeb',
      surface: '#ffffff',
      text: '#1c1917',
      accent: '#f59e0b',
    },
    defaultTypography: {
      headingFont: 'Playfair Display',
      bodyFont: 'DM Sans',
    },
    isActive: true,
  },
  {
    slug: 'developer',
    name: 'Developer Terminal',
    category: 'Developer',
    description: 'Command-line inspired layout with monospace headings and emerald/cyan accents.',
    defaultColors: {
      primary: '#10b981',
      background: '#020617',
      surface: '#0f172a',
      text: '#e2e8f0',
      accent: '#22d3ee',
    },
    defaultTypography: {
      headingFont: 'JetBrains Mono',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'bento-grid',
    name: 'Bento Grid',
    category: 'Developer & Designer',
    description: 'Asymmetric bento cards of varying sizes spotlighting skills and featured projects.',
    defaultColors: {
      primary: '#10b981',
      background: '#030712',
      surface: '#111827',
      text: '#f9fafb',
      accent: '#06b6d4',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'glass',
    name: 'Glassmorphism',
    category: 'UI Designer',
    description: 'Frosted translucent cards floating over soft ambient gradients.',
    defaultColors: {
      primary: '#8b5cf6',
      background: '#090d1a',
      surface: '#1e293b',
      text: '#f8fafc',
      accent: '#22d3ee',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'neo-brutalism',
    name: 'Neo-Brutalism',
    category: 'Creative',
    description: 'Bold high-contrast colors, thick black borders, and hard offset shadows.',
    defaultColors: {
      primary: '#f472b6',
      background: '#facc15',
      surface: '#86efac',
      text: '#000000',
      accent: '#67e8f9',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'timeline',
    name: 'Resume Timeline',
    category: 'Student & Job Seeker',
    description: 'Chronological resume layout placing education and work experience front and center.',
    defaultColors: {
      primary: '#0d9488',
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#0f172a',
      accent: '#0284c7',
    },
    defaultTypography: {
      headingFont: 'Inter',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'sidebar',
    name: 'Sidebar Profile',
    category: 'Professional',
    description: 'Fixed profile and navigation panel on the left, cleanly stacked on mobile.',
    defaultColors: {
      primary: '#38bdf8',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f1f5f9',
      accent: '#10b981',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'magazine',
    name: 'Magazine Editorial',
    category: 'Writer & Marketer',
    description: 'Oversized serif headlines presenting projects as editorial case studies.',
    defaultColors: {
      primary: '#b91c1c',
      background: '#faf7f2',
      surface: '#ffffff',
      text: '#1c1917',
      accent: '#9a3412',
    },
    defaultTypography: {
      headingFont: 'Playfair Display',
      bodyFont: 'DM Sans',
    },
    isActive: true,
  },
  {
    slug: 'desktop-os',
    name: 'Desktop OS',
    category: 'Developer & Creative',
    description: 'Interactive desktop window manager with app dock and floating windows.',
    defaultColors: {
      primary: '#34d399',
      background: '#0f2744',
      surface: '#132f52',
      text: '#f8fafc',
      accent: '#22d3ee',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'rpg-quest',
    name: 'RPG Quest',
    category: 'Developer & Gamer',
    description: 'Gamified character sheet with level badge, XP skill bars, and project quests.',
    defaultColors: {
      primary: '#facc15',
      background: '#1e1035',
      surface: '#2e1a4f',
      text: '#faf5ff',
      accent: '#22d3ee',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'streaming',
    name: 'Streaming Showcase',
    category: 'Creator & Video',
    description: 'Cinema-inspired hero banner and project cards built for visual demos.',
    defaultColors: {
      primary: '#e50914',
      background: '#09090b',
      surface: '#18181b',
      text: '#fafafa',
      accent: '#38bdf8',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'blueprint',
    name: 'Engineering Blueprint',
    category: 'Architect & Engineer',
    description: 'Technical blueprint grid with dashed specs and FIG-numbered system panels.',
    defaultColors: {
      primary: '#ffffff',
      background: '#1d4ed8',
      surface: '#1e40af',
      text: '#ffffff',
      accent: '#93c5fd',
    },
    defaultTypography: {
      headingFont: 'JetBrains Mono',
      bodyFont: 'JetBrains Mono',
    },
    isActive: true,
  },
  {
    slug: 'aurora-orbit',
    name: 'Aurora Orbit',
    category: 'Developer',
    description: 'Obsidian dark layout with floating pill navbar, orbital avatar ring, and cyan-blue gradients.',
    defaultColors: {
      primary: '#3b82f6',
      background: '#090a0d',
      surface: '#14171c',
      text: '#f4f6f8',
      accent: '#22d3ee',
    },
    defaultTypography: {
      headingFont: 'Inter',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'transit-map',
    name: 'Transit Map',
    category: 'Product & Startup',
    description: 'Your career drawn as a metro network, with sections as interchanges and roles as stops.',
    defaultColors: {
      primary: '#d6001c',
      background: '#f3f5f7',
      surface: '#ffffff',
      text: '#14213d',
      accent: '#0067b8',
    },
    defaultTypography: {
      headingFont: 'Inter',
      bodyFont: 'Inter',
    },
    isActive: true,
  },
  {
    slug: 'vinyl-sleeve',
    name: 'Vinyl Sleeve',
    category: 'Musician & Creator',
    description: 'Record-sleeve cover with a spinning disc, projects as a track list and skills as liner credits.',
    defaultColors: {
      primary: '#f0562b',
      background: '#123a40',
      surface: '#0c2a2f',
      text: '#fdf3dc',
      accent: '#f7c548',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'DM Sans',
    },
    isActive: true,
  },
  {
    slug: 'comic-panels',
    name: 'Comic Panels',
    category: 'Illustrator & Artist',
    description: 'Inked comic page with halftone dots, speech bubbles and a panel for every project.',
    defaultColors: {
      primary: '#e0262b',
      background: '#2f86d6',
      surface: '#ffffff',
      text: '#141414',
      accent: '#ffd23f',
    },
    defaultTypography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'DM Sans',
    },
    isActive: true,
  },
  {
    slug: 'field-journal',
    name: 'Field Journal',
    category: 'Researcher & Writer',
    description: 'Botanical notebook with a pressed-flower plate, taped photos and dated entries.',
    defaultColors: {
      primary: '#2f6b3f',
      background: '#edf2e8',
      surface: '#ffffff',
      text: '#1f2d24',
      accent: '#b03a66',
    },
    defaultTypography: {
      headingFont: 'Merriweather',
      bodyFont: 'DM Sans',
    },
    isActive: true,
  },
];

export async function ensureDefaultThemes() {
  for (const theme of BUILT_IN_THEMES) {
    await Theme.updateOne({ slug: theme.slug }, { $set: theme }, { upsert: true });
  }
}

export async function listThemes() {
  await ensureDefaultThemes();
  const themes = await Theme.find({ isActive: true }).sort({ createdAt: 1 });
  return themes.map((t) => t.toJSON());
}
