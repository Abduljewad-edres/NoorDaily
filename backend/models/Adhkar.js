import mongoose from 'mongoose';

const adhkarSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    arabicText: {
      type: String,
      required: true
    },
    transliteration: {
      type: String,
      required: true
    },
    translations: {
      en: { type: String, required: true },
      ar: { type: String },
      am: { type: String },
      om: { type: String }
    },
    reference: {
      type: String,
      required: true
    },
    repetitionCount: {
      type: Number,
      default: 1
    },
    category: {
      type: String,
      required: true,
      enum: ['morning', 'evening', 'afterSalah', 'sleeping', 'waking', 'eating', 'travel', 'home']
    },
    published: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export const Adhkar = mongoose.model('Adhkar', adhkarSchema);

