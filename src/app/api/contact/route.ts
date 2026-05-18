import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, email, phone, department, doctor, date, time, message } = body;

    // In a real application, you would configure these with your actual SMTP credentials from environment variables.
    // For this demonstration, we'll just mock a successful response if SMTP_USER is not set.
    
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail', // or your email service
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: process.env.SMTP_USER,
        to: process.env.SMTP_USER, // sending to clinic email
        subject: `New Appointment Request from ${fullName}`,
        text: `
          New Appointment Request:
          
          Name: ${fullName}
          Email: ${email}
          Phone: ${phone}
          Department: ${department}
          Preferred Doctor: ${doctor}
          Date & Time: ${date} at ${time}
          Message: ${message || 'None'}
        `,
      };

      await transporter.sendMail(mailOptions);
    } else {
      // Mock delay to simulate network request
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Mock email sent successfully. Configure SMTP_USER and SMTP_PASS to send real emails.');
    }

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
