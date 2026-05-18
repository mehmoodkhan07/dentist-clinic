import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { subject, body } = await req.json();

    if (!subject || !body) {
      return NextResponse.json({ error: 'Subject and Body are required parameters' }, { status: 400 });
    }

    const emailLower = (subject + ' ' + body).toLowerCase();
    let category = 'inquiry';
    let draftSubject = `Re: Marsh Clinic Inquiry - ${subject}`;
    let draftBody = '';

    // 1. Determine email category
    if (emailLower.includes('book') || emailLower.includes('appoint') || emailLower.includes('schedule') || emailLower.includes('visit')) {
      category = 'scheduling';
    } else if (emailLower.includes('pain') || emailLower.includes('bleed') || emailLower.includes('emergency') || emailLower.includes('broken')) {
      category = 'emergency';
    } else if (emailLower.includes('complain') || emailLower.includes('bad') || emailLower.includes('angry') || emailLower.includes('refund')) {
      category = 'complaint';
    }

    // 2. Query OpenAI for draft creation if keys exist
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && apiKey.startsWith('sk-')) {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are Aria, the professional virtual clinical coordinator for Marsh Clinic. Draft an empathetic, highly structured, and polished email reply to the patient\'s request. Use clean spacing and professional greetings.'
            },
            {
              role: 'user',
              content: `Classify and reply to this incoming patient email:\nSubject: ${subject}\nBody: ${body}`
            }
          ]
        })
      });

      if (response.ok) {
        const data = await response.json();
        return NextResponse.json({
          category,
          draftSubject,
          draftReply: data.choices[0].message.content
        });
      }
    }

    // 3. Fallback High-Fidelity Draft Templates
    if (category === 'emergency') {
      draftSubject = `URGENT COORDINATE: Marsh Clinic Emergency Support - Re: ${subject}`;
      draftBody = `Dear Patient,

We read your email regarding acute dental discomfort and clinical symptoms. Please note that if you are experiencing severe dental trauma, facial swelling, or uncontrolled bleeding, you should call our emergency coordinator immediately at +92 21 3456 7890.

We have priority same-day emergency slots available. Please let us know if we can contact you directly on your mobile number to confirm an immediate clinic visit.

Sincerely,
Aria
Virtual Clinical Host
Marsh Clinic`;
    } else if (category === 'scheduling') {
      draftSubject = `Marsh Clinic Scheduling Intake - Re: ${subject}`;
      draftBody = `Dear Patient,

Thank you for contacting Marsh Clinic regarding your appointment coordinates. 

To book, reschedule, or cancel a dental consultation with our specialists, you can access your care panel directly at https://marshclinic.com/dashboard or select your slot in 30 seconds using our online intake wizard at https://marshclinic.com/appointment.

If you prefer to book over the phone, please reply with your preferred date and time, or call us at +92 21 3456 7890.

Sincerely,
Aria
Virtual Clinical Host
Marsh Clinic`;
    } else if (category === 'complaint') {
      draftSubject = `Marsh Clinic Service Assurance - Re: ${subject}`;
      draftBody = `Dear Patient,

Thank you for sharing your experience. We are sincerely sorry to learn that our clinical operations did not meet your expectations.

Our clinical directors are reviewing your feedback immediately. A member of our patient advocacy team will contact you directly within 24 hours to address this concern and coordinates standard remediations.

Sincerely,
Aria
Virtual Clinical Host
Marsh Clinic`;
    } else {
      draftBody = `Dear Patient,

Thank you for reaching out to Marsh Clinic. 

Our clinic is dedicated to premium, Swiss-standard biological preservation treatments. We are reviewing your inquiry and will provide a detailed breakdown of options and fee scales shortly.

If you have any immediate questions about veneers, crowns, implants, or aligners, please call us directly at +92 21 3456 7890.

Sincerely,
Aria
Virtual Clinical Host
Marsh Clinic`;
    }

    return NextResponse.json({
      category,
      draftSubject,
      draftReply: draftBody
    });

  } catch (err) {
    console.error('Email reply error:', err);
    return NextResponse.json({ error: 'Failed to draft AI response template' }, { status: 500 });
  }
}
