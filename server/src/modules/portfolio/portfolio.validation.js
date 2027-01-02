import { z } from 'zod';
import { PORTFOLIO_SECTIONS } from './portfolio.model.js';

const hexColorSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Must be a valid 6-digit hex color');

const fontSchema = z.enum([
  'Inter',
  'Plus Jakarta Sans',
  'Playfair Display',
  'DM Sans',
  'JetBrains Mono',
  'Roboto',
  'Merriweather',
  'Kantumruy Pro',
  'Moul',
  'Battambang',
  'Noto Serif Khmer',
]);

export const updatePortfolioSchema = z.object({
  status: z.enum(['draft', 'published', 'unlisted']).optional(),
  seo: z
    .object({
      title: z.string().trim().max(120).optional(),
      description: z.string().trim().max(300).optional(),
    })
    .optional(),
});

export const updatePortfolioThemeSchema = z.object({
  themeSlug: z
    .enum([
      'minimal',
      'modern',
      'creative',
      'developer',
      'bento-grid',
      'glass',
      'neo-brutalism',
      'timeline',
      'sidebar',
      'magazine',
      'desktop-os',
      'rpg-quest',
      'streaming',
      'blueprint',
      'aurora-orbit',
      'swiss-grid',
      'synthwave',
      'luxe-serif',
      'scrapbook',
      'comic-pop',
      'botanical',
      'cyber-hud',
      'zen-ink',
      'angkor-heritage',
      'royal-silk',
      'lotus-pond',
    ])
    .optional(),
  applyThemeDefaults: z.boolean().optional().default(false),
  colors: z
    .object({
      primary: hexColorSchema.optional(),
      background: hexColorSchema.optional(),
      surface: hexColorSchema.optional(),
      text: hexColorSchema.optional(),
      accent: hexColorSchema.optional(),
    })
    .optional(),
  typography: z
    .object({
      headingFont: fontSchema.optional(),
      bodyFont: fontSchema.optional(),
    })
    .optional(),
  sectionOrder: z
    .array(z.enum(PORTFOLIO_SECTIONS))
    .min(1)
    .max(PORTFOLIO_SECTIONS.length)
    .optional(),
  sectionVisibility: z
    .object({
      about: z.boolean().optional(),
      experience: z.boolean().optional(),
      education: z.boolean().optional(),
      skills: z.boolean().optional(),
      certificates: z.boolean().optional(),
      projects: z.boolean().optional(),
      contact: z.boolean().optional(),
    })
    .optional(),
});
