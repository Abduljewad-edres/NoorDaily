import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    preferredLanguage: {
      type: String,
      default: 'en',
      enum: ['en', 'ar', 'am', 'om']
    },
    profileImage: {
      type: String,
      default: ''
    },
    role: {
      type: String,
      default: 'user',
      enum: ['user', 'admin']
    }
  },
  {
    timestamps: true
  }
);

export const User = mongoose.model('User', userSchema);

