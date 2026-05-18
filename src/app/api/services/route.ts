import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Service from '@/models/Service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectToDatabase();
    
    const services = await Service.find({ isActive: true })
      .sort({ order: 1 });

    return NextResponse.json({ services }, { status: 200 });
  } catch (error: any) {
    console.error('Fetch Services API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
