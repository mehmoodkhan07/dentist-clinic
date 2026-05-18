import mongoose, { Schema } from 'mongoose';

const KnowledgeDocSchema = new Schema(
  {
    title: { type: String, required: true },
    category: { type: String, enum: ['Clinic Info', 'Services', 'Doctors', 'Policies', 'FAQ', 'Aftercare', 'Pricing'], required: true },
    content: { type: String, required: true },
    tags: { type: [String], default: [] },
    vectorIndexed: { type: Boolean, default: false },
    timesQueried: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.models.KnowledgeDoc || mongoose.model('KnowledgeDoc', KnowledgeDocSchema);
