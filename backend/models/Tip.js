import mongoose from 'mongoose';

const tipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    arabicText: {
      type: String,
      default: ''
    },
    content: {
      type: String,
      required: true
    },
    reference: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: 'manners',
      enum: ['manners', 'family', 'worship', 'lifestyle']
    },
    practicalAdvice: {
      type: String,
      default: ''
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

export const Tip = mongoose.model('Tip', tipSchema);

