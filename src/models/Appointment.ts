import mongoose, { Schema } from 'mongoose';

const AppointmentSchema = new Schema(
  {
    appointmentId: { type: String, required: true, unique: true, index: true }, // e.g. "APT-2026-0001"
    patient: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    doctor: { type: Schema.Types.ObjectId, ref: 'Doctor', required: true },
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    appointmentDate: { type: Date, required: true },
    appointmentTime: { type: String, required: true }, // e.g. "10:30 AM"
    duration: { type: Number, required: true, default: 30 }, // in minutes
    type: { type: String, enum: ['in-person', 'video'], default: 'in-person' },
    status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled', 'no-show'], default: 'pending' },
    symptoms: { type: String, default: '' },
    notes: { type: String, default: '' }, // doctor notes
    patientNotes: { type: String, default: '' }, // patient notes
    fee: { type: Number, required: true },
    isPaid: { type: Boolean, default: false },
    paymentMethod: { type: String, default: 'Cash' },
    reminderSent: { type: Boolean, default: false },
    cancelReason: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Appointment || mongoose.model('Appointment', AppointmentSchema);
