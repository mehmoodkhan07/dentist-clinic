import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Doctor from '@/models/Doctor';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const specialty = searchParams.get('specialty');
    const query = searchParams.get('query');
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 20;

    const filter: any = { isActive: true };

    if (specialty) {
      filter.specialty = { $regex: new RegExp(specialty, 'i') };
    }

    if (query) {
      filter.name = { $regex: new RegExp(query, 'i') };
    }

    const doctors = await Doctor.find(filter)
      .limit(limit)
      .sort({ experience: -1 });

    return NextResponse.json({ doctors }, { status: 200 });
  } catch (error: any) {
    console.error('Fetch Doctors API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
