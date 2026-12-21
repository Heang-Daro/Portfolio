import mongoose from 'mongoose';

const languageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 50 },
    proficiency: {
      type: String,
      enum: ['Native', 'Fluent', 'Professional', 'Intermediate', 'Basic'],
      default: 'Professional',
    },
  },
  { _id: false },
);

const userProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[a-z0-9_-]{3,30}$/,
      index: true,
    },
    profilePhotoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    professionalTitle: {
      type: String,
      trim: true,
      maxlength: 150,
      default: '',
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    publicEmail: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    emailVisible: {
      type: Boolean,
      default: false,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
      default: '',
    },
    phoneVisible: {
      type: Boolean,
      default: false,
    },
    website: {
      type: String,
      trim: true,
      default: '',
    },
    socialLinks: {
      github: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      twitter: { type: String, trim: true, default: '' },
      dribbble: { type: String, trim: true, default: '' },
      behance: { type: String, trim: true, default: '' },
      youtube: { type: String, trim: true, default: '' },
      telegram: { type: String, trim: true, default: '' },
      facebook: { type: String, trim: true, default: '' },
      tiktok: { type: String, trim: true, default: '' },
      inLove: { type: String, trim: true, default: '' },
    },
    languages: {
      type: [languageSchema],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 20,
        message: 'Maximum 20 languages allowed',
      },
    },
    isPublic: {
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

export const UserProfile = mongoose.model('UserProfile', userProfileSchema);
