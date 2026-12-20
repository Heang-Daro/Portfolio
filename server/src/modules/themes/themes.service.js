import { Theme } from './theme.model.js';

export const BUILT_IN_THEMES = [
  {
    slug: 'minimal',
    name: 'Minimal',
    description: 'Clean, distraction-free typography with generous whitespace.',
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
    name: 'Developer',
    description: 'Terminal-inspired layout with monospace headings and emerald accents.',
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
];

export async function ensureDefaultThemes() {
  for (const theme of BUILT_IN_THEMES) {
    await Theme.updateOne({ slug: theme.slug }, { $setOnInsert: theme }, { upsert: true });
  }
}

export async function listThemes() {
  await ensureDefaultThemes();
  const themes = await Theme.find({ isActive: true }).sort({ createdAt: 1 });
  return themes.map((t) => t.toJSON());
}
