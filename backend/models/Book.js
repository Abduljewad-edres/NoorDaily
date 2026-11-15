import mongoose from 'mongoose';

const chapterSchema = new mongoose.Schema({
  id: String,
  title: { type: String, required: true },
  content: { type: String, required: true }
});

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    englishTitle: {
      type: String,
      trim: true
    },
    author: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    coverImage: {
      type: String,
      default: ''
    },
    category: {
      type: String,
      required: true,
      enum: ['aqeedah', 'taharah', 'salah', 'sawm', 'manners', 'supplications', 'knowledge', 'prophets']
    },
    language: {
      type: String,
      default: 'ar'
    },
    chapters: [chapterSchema],
    source: {
      type: String,
      default: 'Authentic Islamic Heritage'
    },
    downloadable: {
      type: Boolean,
      default: true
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

export const Book = mongoose.model('Book', bookSchema);

