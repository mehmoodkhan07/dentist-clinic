import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import KnowledgeDoc from '@/models/KnowledgeDoc';

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();

    // Query all knowledge documents sorted by latest
    const docs = await KnowledgeDoc.find({}).sort({ createdAt: -1 });

    return NextResponse.json({ docs });
  } catch (err) {
    console.error('Error listing knowledge base:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();
    const { title, category, content, tags } = await req.json();

    if (!title || !category || !content) {
      return NextResponse.json({ error: 'Title, Category, and Content are required' }, { status: 400 });
    }

    const newDoc = await KnowledgeDoc.create({
      title,
      category,
      content,
      tags: tags || []
    });

    return NextResponse.json({ success: true, doc: newDoc });
  } catch (err) {
    console.error('Error creating knowledge doc:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Document ID is required' }, { status: 400 });
    }

    const deleted = await KnowledgeDoc.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Knowledge document not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Error deleting knowledge doc:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
