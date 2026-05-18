import mongoose, { Schema } from 'mongoose';

const ServiceSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    shortDescription: { type: String, required: true, maxlength: 150 },
    description: { type: String, required: true },
    icon: { type: String, required: true }, // e.g. "Shield", "Activity"
    image: { type: String, default: '' },
    duration: { type: String, default: '30-45 minutes' },
    price: {
      from: { type: Number, required: true, default: 1000 },
      to: { type: Number, required: true, default: 5000 },
      currency: { type: String, default: 'PKR' },
    },
    features: { type: [String], default: [] },
    category: { type: String, default: 'General' },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Service || mongoose.model('Service', ServiceSchema);
