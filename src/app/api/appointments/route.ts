import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Appointment from '@/models/Appointment';
import Doctor from '@/models/Doctor';
import Service from '@/models/Service';

import { getNextSequenceValue } from '@/lib/counter';

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized. Please sign in.' }, { status: 401 });
    }

    await connectToDatabase();

    const body = await request.json();
    const { doctorId, serviceId, appointmentDate, appointmentTime, type, symptoms, patientNotes } = body;

    if (!doctorId || !serviceId || !appointmentDate || !appointmentTime) {
      return NextResponse.json({ error: 'Required booking parameters are missing.' }, { status: 400 });
    }

    // Retrieve Doctor and Service details for fee/verification
    const doctor = await Doctor.findById(doctorId);
    const service = await Service.findById(serviceId);

    if (!doctor || !service) {
      return NextResponse.json({ error: 'Doctor or Service could not be resolved.' }, { status: 404 });
    }

    // Generate consecutive sequential Appointment ID reference atomically
    const seq = await getNextSequenceValue('appointment');
    const formattedId = `APT-${new Date().getFullYear()}-${String(seq).padStart(4, '0')}`;

    // Create Appointment record in database
    const newAppointment = await Appointment.create({
      appointmentId: formattedId,
      patient: (session.user as any).id,
      doctor: doctorId,
      service: serviceId,
      appointmentDate: new Date(appointmentDate),
      appointmentTime,
      duration: 30,
      type: type || 'in-person',
      status: 'pending',
      symptoms: symptoms || '',
      patientNotes: patientNotes || '',
      fee: doctor.consultationFee || 1500,
      isPaid: false,
      paymentMethod: 'Cash',
      reminderSent: false,
    });

    // Mock Nodemailer email dispatch
    console.log(`[SMTP Nodemailer Notification] Appointment Ref ${formattedId} dispatched successfully to patient ${session.user.email}`);

    return NextResponse.json({
      message: 'Appointment booked successfully!',
      appointment: newAppointment,
    }, { status: 201 });
  } catch (error: any) {
    console.error('Appointments API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();

    // Patients can retrieve their own appointments; admins retrieve all appointments
    const query = (session.user as any).role === 'admin' 
      ? {} 
      : { patient: (session.user as any).id };

    const appointments = await Appointment.find(query)
      .populate('doctor', 'name specialty avatar')
      .populate('service', 'name shortDescription')
      .populate('patient', 'name email phone')
      .sort({ createdAt: -1 });

    return NextResponse.json({ appointments }, { status: 200 });
  } catch (error: any) {
    console.error('Fetch Appointments API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
