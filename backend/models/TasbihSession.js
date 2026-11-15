import mongoose from 'mongoose';

const tasbihSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    dhikrName: {
      type: String,
      required: true
    },
    count: {
      type: Number,
      required: true
    },
    target: {
      type: Number,
      default: 33
    },
    startedAt: {
      type: Date,
      default: Date.now
    },
    completedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

export const TasbihSession = mongoose.model('TasbihSession', tasbihSessionSchema);

