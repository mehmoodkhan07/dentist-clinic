import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Appointment from '@/models/Appointment';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params; // Asynchronously await params for Next.js 16+
    const body = await request.json();
    const { status, cancelReason } = body;

    await connectToDatabase();

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    const userId = (session.user as any).id;
    const isOwner = appointment.patient.toString() === userId;
    const isAdmin = (session.user as any).role === 'admin';

    if (!isOwner && !isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Cancel own appointment, or Admin changing status
    if (!isAdmin) {
      // Patient can only change state to cancelled
      appointment.status = 'cancelled';
      appointment.cancelReason = cancelReason || 'Patient cancelled via portal';
    } else {
      // Admin can update status to confirmed, completed, cancelled, or no-show
      if (status) appointment.status = status;
      if (cancelReason) appointment.cancelReason = cancelReason;
    }

    await appointment.save();

    console.log(`[SMTP Nodemailer Notification] Appointment Ref ${appointment.appointmentId} status updated to ${appointment.status}`);

    return NextResponse.json({
      message: 'Appointment status updated successfully!',
      appointment,
    }, { status: 200 });
  } catch (error: any) {
    console.error('Update Appointment API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params; // Asynchronously await params for Next.js 16+

    await connectToDatabase();
    const result = await Appointment.findByIdAndDelete(id);

    if (!result) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Appointment deleted successfully' }, { status: 200 });
  } catch (error: any) {
    console.error('Delete Appointment API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
