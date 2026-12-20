import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: /^[a-z0-9-]+$/,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    thumbnailUrl: {
      type: String,
      trim: true,
      default: '',
    },
    galleryImages: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 12,
        message: 'Maximum 12 gallery images allowed',
      },
    },
    technologies: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 25,
        message: 'Maximum 25 technologies allowed',
      },
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
    },
    liveDemoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    visibility: {
      type: String,
      enum: ['public', 'private', 'unlisted'],
      default: 'public',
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

projectSchema.index({ user: 1, slug: 1 }, { unique: true });
projectSchema.index({ user: 1, isFeatured: -1, createdAt: -1 });

export const Project = mongoose.model('Project', projectSchema);
