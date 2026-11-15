import mongoose from 'mongoose';

const userNoteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    localId: {
      type: Number
    },
    title: {
      type: String,
      default: ''
    },
    content: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: 'reflection'
    }
  },
  {
    timestamps: true
  }
);

export const UserNote = mongoose.model('UserNote', userNoteSchema);

