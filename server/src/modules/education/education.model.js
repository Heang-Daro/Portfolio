import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    institution: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    degree: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    fieldOfStudy: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      default: null,
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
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

educationSchema.index({ user: 1, startDate: -1 });

export const Education = mongoose.model('Education', educationSchema);
