import mongoose, { Schema } from 'mongoose';

const AvailableSlotSchema = new Schema({
  day: { type: String, required: true },
  startTime: { type: String, required: true }, // "09:00"
  endTime: { type: String, required: true }, // "17:00"
  slotDuration: { type: Number, required: true, default: 30 }, // duration in minutes
});

const DoctorSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, default: '' },
    avatar: { type: String, default: '' },
    coverImage: { type: String, default: '' },
    specialty: { type: String, required: true }, // e.g. "Cosmetic Dentistry"
    department: { type: String, required: true }, // e.g. "Orthodontics"
    qualifications: { type: [String], default: [] }, // ["BDS", "MDS"]
    experience: { type: Number, default: 0 },
    bio: { type: String, default: '' },
    shortBio: { type: String, default: '' },
    languages: { type: [String], default: ['English'] },
    rating: { type: Number, default: 5 },
    totalReviews: { type: Number, default: 0 },
    totalPatients: { type: Number, default: 0 },
    consultationFee: { type: Number, required: true, default: 1500 },
    availableDays: { type: [String], default: [] }, // ["Monday", "Tuesday"]
    availableSlots: [AvailableSlotSchema],
    socialLinks: {
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
      facebook: { type: String, default: '' },
    },
    isAvailable: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Doctor || mongoose.model('Doctor', DoctorSchema);
