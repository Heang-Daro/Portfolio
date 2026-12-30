import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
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
    issuer: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    issueDate: {
      type: Date,
      required: true,
    },
    expirationDate: {
      type: Date,
      default: null,
    },
    credentialId: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    credentialUrl: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    imageUrl: {
      type: String,
      trim: true,
      maxlength: 2000000,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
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

certificateSchema.index({ user: 1, issueDate: -1 });

export const Certificate = mongoose.model('Certificate', certificateSchema);
