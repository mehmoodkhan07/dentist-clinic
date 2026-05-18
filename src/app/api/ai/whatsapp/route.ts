import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import Appointment from '@/models/Appointment';
import ChatSession from '@/models/ChatSession';

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    // Twilio sends data as application/x-www-form-urlencoded
    const formData = await req.formData();
    const from = formData.get('From')?.toString() || ''; // e.g. whatsapp:+923331234567 or +923331234567
    const body = formData.get('Body')?.toString()?.trim() || '';

    if (!from || !body) {
      return new NextResponse('<Response></Response>', {
        headers: { 'Content-Type': 'text/xml' }
      });
    }

    const patientPhone = from.replace('whatsapp:', '').trim();
    let twimlMsg = "Thank you for contacting Marsh Clinic. Aria, our virtual assistant, is reviewing your request. For immediate booking, please call +92 21 3456 7890.";

    // Query active pending appointments for the patient's phone
    const activeBooking = await Appointment.findOne({
      patientPhone: new RegExp(patientPhone, 'i'),
      status: 'pending'
    }).sort({ createdAt: -1 });

    const inputLower = body.toLowerCase();

    // 1. Process standard Twilio WhatsApp intake shortcodes
    if (activeBooking) {
      if (body === '1') {
        activeBooking.status = 'confirmed';
        await activeBooking.save();
        twimlMsg = `✅ Success! Your dental appointment with Dr. Sarah Chiswick on ${activeBooking.appointmentDate} at ${activeBooking.appointmentTime} is now fully CONFIRMED. We look forward to welcoming you!`;
      } else if (body === '2') {
        activeBooking.status = 'cancelled';
        activeBooking.cancelReason = 'Cancelled via WhatsApp shortcode';
        await activeBooking.save();
        twimlMsg = `📅 Got it. Your appointment on ${activeBooking.appointmentDate} has been CANCELLED as requested. If this was a mistake, you can reschedule at any time.`;
      }
    } else {
      if (inputLower.includes('book') || inputLower.includes('appoint')) {
        twimlMsg = "🦷 Book your Swiss-standard dental appointment in 30 seconds! Follow this link to select your doctor and slot: https://marshclinic.com/appointment";
      } else if (inputLower.includes('emergency') || inputLower.includes('pain') || inputLower.includes('hurt')) {
        twimlMsg = "🚨 EMERGENCY NOTICE: For acute swelling, severe dental trauma, or uncontrollable bleeding, please call our emergency hotline immediately at +92 21 3456 7890. We are ready to help.";
      } else if (inputLower.includes('hours') || inputLower.includes('time')) {
        twimlMsg = "🕒 Marsh Clinic is open Monday to Saturday from 09:00 AM to 06:00 PM. We are closed on Sundays.";
      } else if (inputLower.includes('location') || inputLower.includes('address') || inputLower.includes('where')) {
        twimlMsg = "📍 Find us at 12 Clifton Road, Block 5, Clifton, Karachi. Secure parking is available for all patients.";
      }
    }

    // Return official Twilio TwiML XML payload
    const twimlResponse = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Message>${twimlMsg}</Message>
</Response>`;

    return new NextResponse(twimlResponse, {
      headers: { 'Content-Type': 'text/xml' }
    });

  } catch (err) {
    console.error('WhatsApp Webhook Error:', err);
    return new NextResponse('<Response><Message>Clinical systems experiencing minor delays. Please call support at +92 21 3456 7890.</Message></Response>', {
      headers: { 'Content-Type': 'text/xml' }
    });
  }
}
