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
