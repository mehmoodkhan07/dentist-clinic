import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Testimonial from '@/models/Testimonial';

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { treatment, rating, review } = body;

    if (!treatment || !rating || !review) {
      return NextResponse.json({ error: 'Treatment category, rating, and review are required fields.' }, { status: 400 });
    }

    await connectToDatabase();

    const newTestimonial = await Testimonial.create({
      patientName: session.user.name,
      patientAvatar: session.user.image || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80',
      treatment,
      rating: parseInt(rating),
      review,
      isApproved: false, // Needs admin approval to go public!
    });

    return NextResponse.json({ message: 'Review submitted for approval!', review: newTestimonial }, { status: 201 });
  } catch (error: any) {
    console.error('Testimonial Submission API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const session = await auth();
    const { searchParams } = new URL(request.url);
    const all = searchParams.get('all') === 'true';

    await connectToDatabase();

    const filter: any = {};
    
    // Only show unapproved reviews if logged in as admin requesting 'all'
    if (all && session?.user && (session.user as any).role === 'admin') {
      // Fetch all reviews for admin panels
    } else {
      filter.isApproved = true; // Fetch approved reviews for public landing sections
    }

    const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({ testimonials }, { status: 200 });
  } catch (error: any) {
    console.error('Fetch Testimonials API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
