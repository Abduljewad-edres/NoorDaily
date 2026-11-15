import mongoose from 'mongoose';

const bookmarkSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    contentType: {
      type: String,
      required: true,
      enum: ['book', 'adhkar', 'guide', 'tip']
    },
    contentId: {
      type: String,
      required: true
    },
    title: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

export const Bookmark = mongoose.model('Bookmark', bookmarkSchema);

