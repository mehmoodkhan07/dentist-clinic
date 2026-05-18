import mongoose, { Schema } from 'mongoose';

const GallerySchema = new Schema(
  {
    imageUrl: { type: String, required: true },
    title: { type: String, default: '' },
    category: { 
      type: String, 
      enum: ['Hero', 'Team', 'Clinic', 'Before-After'], 
      default: 'Clinic' 
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Gallery || mongoose.model('Gallery', GallerySchema);
