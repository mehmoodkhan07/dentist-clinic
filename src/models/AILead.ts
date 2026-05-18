import mongoose, { Schema } from 'mongoose';

const AILeadSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, default: '' },
    phone: { type: String, required: true },
    concern: { type: String, default: '' },
    source: { type: String, enum: ['chatbot', 'whatsapp', 'contact_form', 'phone', 'walk_in'], default: 'chatbot' },
    sessionId: { type: String, default: '' },
    score: { type: Number, default: 0 },
    scoreBreakdown: {
      hasPhone: { type: Boolean, default: false },
      hasEmail: { type: Boolean, default: false },
      specificConcern: { type: Boolean, default: false },
      urgency: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
      engagementLevel: { type: Number, default: 0 }
    },
    status: { type: String, enum: ['new', 'contacted', 'qualified', 'booked', 'lost'], default: 'new' },
    followUpAttempts: { type: Number, default: 0 },
    lastContactedAt: { type: Date, default: null },
    notes: { type: String, default: '' },
    assignedTo: { type: String, default: '' },
    convertedToAppointment: { type: Schema.Types.ObjectId, ref: 'Appointment', default: null },
    tags: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.models.AILead || mongoose.model('AILead', AILeadSchema);
