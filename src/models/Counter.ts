import mongoose, { Schema } from 'mongoose';

const CounterSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    seq: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Counter || mongoose.model('Counter', CounterSchema);
