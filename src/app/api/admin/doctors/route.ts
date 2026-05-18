import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Doctor from '@/models/Doctor';

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { name, slug, specialty, description, consultationFee, avatar, availableDays, availableTimes } = body;

    if (!name || !specialty || !consultationFee) {
      return NextResponse.json({ error: 'Name, specialty, and consultation fee are required' }, { status: 400 });
    }

    await connectToDatabase();

    const formattedSlug = slug || name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '');
    const generatedEmail = body.email || `${name.toLowerCase().replace(/\s+/g, '')}_${Math.floor(Math.random() * 1000)}@marshclinic.com`;
    const selectedDepartment = body.department || specialty || 'General Dentistry';

    const newDoctor = await Doctor.create({
      name,
      slug: formattedSlug,
      email: generatedEmail,
      specialty,
      department: selectedDepartment,
      description: description || '',
      consultationFee,
      avatar: avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
      availableDays: availableDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      availableTimes: availableTimes || ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      isActive: true,
      experience: 5,
      rating: 5.0,
      totalReviews: 0,
    });

    return NextResponse.json({ message: 'Doctor added successfully!', doctor: newDoctor }, { status: 201 });
  } catch (error: any) {
    console.error('Admin Doctors API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
