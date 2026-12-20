import mongoose from 'mongoose';

const portfolioViewSchema = new mongoose.Schema(
  {
    portfolioOwner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      default: null,
      index: true,
    },
    eventType: {
      type: String,
      enum: ['portfolio_view', 'project_view'],
      default: 'portfolio_view',
    },
    visitorHash: {
      type: String,
      required: true,
      index: true,
    },
    referrer: {
      type: String,
      default: 'Direct',
    },
    deviceCategory: {
      type: String,
      enum: ['desktop', 'mobile', 'tablet', 'bot', 'unknown'],
      default: 'unknown',
    },
    browserCategory: {
      type: String,
      default: 'Other',
    },
    country: {
      type: String,
      default: 'Unknown',
    },
    dateBucket: {
      type: String,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

portfolioViewSchema.index({ portfolioOwner: 1, dateBucket: 1 });
portfolioViewSchema.index({ portfolioOwner: 1, visitorHash: 1, eventType: 1, project: 1, dateBucket: 1 });

export const PortfolioView = mongoose.model('PortfolioView', portfolioViewSchema);
