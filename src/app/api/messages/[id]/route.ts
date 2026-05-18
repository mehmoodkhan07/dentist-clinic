import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import ChatSession from '@/models/ChatSession';

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const { wasHandedToHuman } = await req.json();

    const session = await ChatSession.findByIdAndUpdate(
      id,
      { wasHandedToHuman },
      { new: true }
    );

    if (!session) {
      return NextResponse.json({ error: 'Chat session not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, session });
  } catch (err) {
    console.error('Error updating session:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest, { params }: Params) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const { content } = await req.json();

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    // Append admin message to session logs
    const session = await ChatSession.findById(id);
    if (!session) {
      return NextResponse.json({ error: 'Chat session not found' }, { status: 404 });
    }

    session.messages.push({
      role: 'assistant',
      content,
      timestamp: new Date()
    });

    await session.save();

    return NextResponse.json({ success: true, session });
  } catch (err) {
    console.error('Error sending message:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
