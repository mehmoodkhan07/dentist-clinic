import mongoose, { Schema } from 'mongoose';

const BlogSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String, default: '' },
    author: {
      name: { type: String, required: true },
      avatar: { type: String, default: '' },
      role: { type: String, default: 'Medical Contributor' },
    },
    category: { type: String, required: true, default: 'Dental Health' },
    tags: { type: [String], default: [] },
    readTime: { type: Number, default: 5 }, // in minutes
    views: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
