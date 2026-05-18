import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import ChatSession from '@/models/ChatSession';

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();

    // Retrieve active sessions sorted by latest updates
    const sessions = await ChatSession.find({})
      .sort({ updatedAt: -1 })
      .limit(30);

    return NextResponse.json({ sessions });
  } catch (err) {
    console.error('Error fetching sessions:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
