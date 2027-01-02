import mongoose from 'mongoose';

const THEME_SLUGS = [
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
];

const themeSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      enum: THEME_SLUGS,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: 'Anyone',
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    defaultColors: {
      primary: { type: String, required: true },
      background: { type: String, required: true },
      surface: { type: String, required: true },
      text: { type: String, required: true },
      accent: { type: String, required: true },
    },
    defaultTypography: {
      headingFont: { type: String, required: true },
      bodyFont: { type: String, required: true },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  },
);

export const Theme = mongoose.model('Theme', themeSchema);
