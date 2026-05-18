import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Service from '@/models/Service';

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
        const { name, slug, shortDescription, fullDescription, price, duration, image } = body;

    if (!name || !price) {
      return NextResponse.json({ error: 'Name and price coordinates are required' }, { status: 400 });
    }

    await connectToDatabase();

    const count = await Service.countDocuments();

    const formattedSlug = slug || name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '');
    const generatedShortDesc = (shortDescription || 'Professional dental care and clinical specialist procedures.').substring(0, 150);
    const generatedDesc = body.description || fullDescription || shortDescription || 'Our expert clinical team delivers premium, biologically safe oral health procedures.';
    const selectedIcon = body.icon || 'Sparkles';
    const selectedDuration = duration ? duration.toString() : '30-45 mins';

    const newService = await Service.create({
      name,
      slug: formattedSlug,
      shortDescription: generatedShortDesc,
      description: generatedDesc,
      icon: selectedIcon,
      image: image || '',
      price: {
        from: price.from || 1000,
        to: price.to || 3000,
      },
      duration: selectedDuration,
      isActive: true,
      order: count + 1,
    });

    return NextResponse.json({ message: 'Service added successfully!', service: newService }, { status: 201 });
  } catch (error: any) {
    console.error('Admin Services API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
