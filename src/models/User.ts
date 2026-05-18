import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    phone: { type: String, default: '' },
    avatar: { type: String, default: '' },
    role: { type: String, enum: ['patient', 'admin'], default: 'patient' },
    gender: { type: String, enum: ['male', 'female', 'other'], default: 'male' },
    dateOfBirth: { type: Date, default: null },
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      country: { type: String, default: '' },
    },
    bloodGroup: { type: String, default: '' },
    medicalHistory: { type: [String], default: [] },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    provider: { type: String, enum: ['credentials', 'google'], default: 'credentials' },
    googleId: { type: String, default: '' },
    resetPasswordToken: { type: String, default: '' },
    resetPasswordExpiry: { type: Date, default: null },
  },
  { timestamps: true }
);

// Prevent compiled model reuse errors during development hot-reloads
export default mongoose.models.User || mongoose.model('User', UserSchema);
