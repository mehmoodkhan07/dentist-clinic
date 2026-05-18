import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    
    const body = await request.json();
    const { name, email, password, phone, gender, dateOfBirth } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required fields' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toString().toLowerCase();

    // Check duplicate email
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return NextResponse.json(
        { error: 'An account already exists with this email address' },
        { status: 400 }
      );
    }

    // Hash user credentials password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create clinical patient user account
    const newUser = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      phone: phone || '',
      gender: gender || 'male',
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      role: 'patient',
      provider: 'credentials',
      isActive: true,
      isVerified: false,
    });

    return NextResponse.json(
      { 
        message: 'Account registered successfully!', 
        user: { 
          id: newUser._id.toString(), 
          name: newUser.name, 
          email: newUser.email 
        } 
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
