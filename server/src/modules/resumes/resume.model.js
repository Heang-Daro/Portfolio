import mongoose from 'mongoose';

const customSectionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    items: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 20,
        message: 'Maximum 20 items per custom section',
      },
    },
  },
  { _id: false },
);

const resumeSchema = new mongoose.Schema(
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
      maxlength: 120,
    },
    template: {
      type: String,
      enum: ['classic', 'modern', 'minimal', 'executive'],
      default: 'classic',
    },
    summary: {
      type: String,
      trim: true,
      maxlength: 2500,
      default: '',
    },
    selectedEducationIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Education' }],
    selectedExperienceIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Experience' }],
    selectedSkillIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
    selectedProjectIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Project' }],
    customSections: {
      type: [customSectionSchema],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 10,
        message: 'Maximum 10 custom sections allowed',
      },
    },
    includePhoto: {
      type: Boolean,
      default: false,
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

resumeSchema.index({ user: 1, updatedAt: -1 });

export const Resume = mongoose.model('Resume', resumeSchema);
