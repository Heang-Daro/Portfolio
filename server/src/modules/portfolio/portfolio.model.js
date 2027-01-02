import mongoose from 'mongoose';

export const PORTFOLIO_SECTIONS = [
  'about',
  'experience',
  'education',
  'skills',
  'certificates',
  'projects',
  'contact',
];

const portfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'unlisted'],
      default: 'draft',
      index: true,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    themeSlug: {
      type: String,
      enum: [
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
      ],
      default: 'modern',
    },
    themeSettings: {
      colors: {
        primary: { type: String, default: '#6366f1' },
        background: { type: String, default: '#09090b' },
        surface: { type: String, default: '#18181b' },
        text: { type: String, default: '#f4f4f5' },
        accent: { type: String, default: '#38bdf8' },
      },
      typography: {
        headingFont: { type: String, default: 'Plus Jakarta Sans' },
        bodyFont: { type: String, default: 'Inter' },
      },
      sectionOrder: {
        type: [String],
        default: [...PORTFOLIO_SECTIONS],
      },
      sectionVisibility: {
        about: { type: Boolean, default: true },
        experience: { type: Boolean, default: true },
        education: { type: Boolean, default: true },
        skills: { type: Boolean, default: true },
        certificates: { type: Boolean, default: true },
        projects: { type: Boolean, default: true },
        contact: { type: Boolean, default: true },
      },
    },
    seo: {
      title: { type: String, trim: true, maxlength: 120, default: '' },
      description: { type: String, trim: true, maxlength: 300, default: '' },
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

export const Portfolio = mongoose.model('Portfolio', portfolioSchema);
