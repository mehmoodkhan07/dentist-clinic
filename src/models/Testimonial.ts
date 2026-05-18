import mongoose, { Schema } from 'mongoose';

const TestimonialSchema = new Schema(
  {
    patientName: { type: String, required: true },
    patientAvatar: { type: String, default: '' },
    patientAge: { type: Number, default: 30 },
    treatment: { type: String, required: true }, // e.g. "Dental Veneers"
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
    review: { type: String, required: true },
    videoUrl: { type: String, default: '' },
    isApproved: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);
