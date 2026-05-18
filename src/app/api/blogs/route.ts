import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Blog from '@/models/Blog';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '3');

    await connectToDatabase();

    const blogs = await Blog.find({ isPublished: true })
      .sort({ publishedAt: -1 })
      .limit(limit)
      .lean();

    return NextResponse.json({ blogs });
  } catch (err) {
    console.error('Error fetching blogs API:', err);
    return NextResponse.json({ error: 'Failed to retrieve blog posts' }, { status: 500 });
  }
}
