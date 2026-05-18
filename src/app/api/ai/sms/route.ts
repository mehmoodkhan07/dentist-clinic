import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import Appointment from '@/models/Appointment';

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    // Parse URL-encoded Twilio form parameters
    const formData = await req.formData();
    const from = formData.get('From')?.toString() || '';
    const body = formData.get('Body')?.toString()?.trim() || '';

    if (!from || !body) {
      return new NextResponse('<Response></Response>', {
        headers: { 'Content-Type': 'text/xml' }
      });
    }

    const patientPhone = from.trim();
    let smsReply = "Marsh Clinic Virtual Support: We have received your SMS. For general appointment schedules or emergency consultations, please call +92 21 3456 7890.";

    // Check for pending appointment triggers
    const activeBooking = await Appointment.findOne({
      patientPhone: new RegExp(patientPhone, 'i'),
      status: 'pending'
    }).sort({ createdAt: -1 });

    const inputLower = body.toLowerCase();

    if (activeBooking) {
      if (body === '1' || inputLower === 'confirm') {
        activeBooking.status = 'confirmed';
        await activeBooking.save();
        smsReply = `✅ Marsh Clinic: Your dental visit on ${activeBooking.appointmentDate} at ${activeBooking.appointmentTime} is CONFIRMED. Thank you!`;
      } else if (body === '2' || inputLower === 'cancel') {
        activeBooking.status = 'cancelled';
        activeBooking.cancelReason = 'Cancelled via SMS shortcode';
        await activeBooking.save();
        smsReply = `📅 Marsh Clinic: Your appointment on ${activeBooking.appointmentDate} has been successfully CANCELLED.`;
      }
    }

    const twimlResponse = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Message>${smsReply}</Message>
</Response>`;

    return new NextResponse(twimlResponse, {
      headers: { 'Content-Type': 'text/xml' }
    });

  } catch (err) {
    console.error('SMS Webhook Error:', err);
    return new NextResponse('<Response><Message>Clinical systems experiencing minor delays. Please call support at +92 21 3456 7890.</Message></Response>', {
      headers: { 'Content-Type': 'text/xml' }
    });
  }
}
