import mongoose, { Schema } from 'mongoose';

const ChatMessageSchema = new Schema(
  {
    role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
    content: { type: String, required: true },
    toolCall: { type: Object, default: null },
    toolResult: { type: Object, default: null },
    timestamp: { type: Date, default: Date.now }
  },
  { _id: false }
);

const ChatSessionSchema = new Schema(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    visitorInfo: {
      ip: { type: String, default: '' },
      userAgent: { type: String, default: '' },
      referrer: { type: String, default: '' },
      pageUrl: { type: String, default: '' }
    },
    messages: { type: [ChatMessageSchema], default: [] },
    intent: { type: String, enum: ['booking', 'inquiry', 'emergency', 'complaint', 'unknown'], default: 'unknown' },
    outcome: { type: String, enum: ['booked', 'lead_captured', 'escalated', 'abandoned', 'ongoing'], default: 'ongoing' },
    appointmentId: { type: Schema.Types.ObjectId, ref: 'Appointment', default: null },
    leadId: { type: Schema.Types.ObjectId, ref: 'AILead', default: null },
    rating: { type: Number, default: 0 }, // 1 = down, 2 = up
    feedback: { type: String, default: '' },
    duration: { type: Number, default: 0 }, // in seconds
    messageCount: { type: Number, default: 0 },
    wasHandedToHuman: { type: Boolean, default: false },
    humanMessages: {
      type: [{
        sender: { type: String, enum: ['patient', 'admin'], required: true },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now }
      }],
      default: []
    }
  },
  { timestamps: true }
);

export default mongoose.models.ChatSession || mongoose.model('ChatSession', ChatSessionSchema);
