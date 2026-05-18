import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';

export async function PUT(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
        const { name, phone, gender, dateOfBirth, bloodGroup, medicalHistory, address, avatar } = body;

    await connectToDatabase();

    const userId = (session.user as any).id;
    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Update user properties
    if (name) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (gender) user.gender = gender;
    if (dateOfBirth !== undefined) user.dateOfBirth = dateOfBirth ? new Date(dateOfBirth) : null;
    if (bloodGroup !== undefined) user.bloodGroup = bloodGroup;
    if (medicalHistory !== undefined) user.medicalHistory = medicalHistory;
    if (avatar !== undefined) user.avatar = avatar;
    if (address !== undefined) {
      user.address = {
        street: address.street || '',
        city: address.city || '',
        state: address.state || '',
        country: address.country || '',
      };
    }

    await user.save();

    return NextResponse.json({
      message: 'Profile updated successfully!',
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone,
        gender: user.gender,
        dateOfBirth: user.dateOfBirth,
        bloodGroup: user.bloodGroup,
        medicalHistory: user.medicalHistory,
        address: user.address,
        avatar: user.avatar,
      }
    }, { status: 200 });
  } catch (error: any) {
    console.error('Update Profile API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
