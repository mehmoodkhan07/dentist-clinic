import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import { auth } from '@/lib/auth';
import ChatSession from '@/models/ChatSession';
import Doctor from '@/models/Doctor';
import Service from '@/models/Service';
import { systemPrompt } from '@/lib/ai/systemPrompt';
import { openaiToolsList, executeToolCall } from '@/lib/ai/appointmentTools';

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    // Identify logged-in user (if any) to pass into tool calls
    const session = await auth();
    const sessionUser = session?.user ? {
      id: (session.user as any).id as string,
      name: session.user.name || '',
      email: session.user.email || '',
    } : null;

    const { message, sessionId, richAction } = await req.json();

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID required' }, { status: 400 });
    }

    // 1. Fetch or create Chat Session in MongoDB
    let sessionDoc = await ChatSession.findOne({ sessionId });
    if (!sessionDoc) {
      sessionDoc = await ChatSession.create({
        sessionId,
        messages: [],
        visitorInfo: {
          ip: req.headers.get('x-forwarded-for') || '',
          userAgent: req.headers.get('user-agent') || '',
          referrer: req.headers.get('referer') || '',
          pageUrl: req.nextUrl.href
        }
      });
    }

    // Increment message count
    sessionDoc.messageCount = (sessionDoc.messageCount || 0) + 1;

    // Check if human takeover is already active
    if (sessionDoc.wasHandedToHuman) {
      // Append user message to human history and return placeholder response
      sessionDoc.messages.push({
        role: 'user',
        content: message,
        timestamp: new Date()
      });
      await sessionDoc.save();

      return NextResponse.json({
        reply: "Our clinical coordinator is currently reviewing your chat and will message you directly shortly. Thank you for your patience.",
        wasHandedToHuman: true
      });
    }

    // Append new user message to session history
    sessionDoc.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });

    // 2. Handle rich client card triggers directly before sending to LLM
    if (richAction) {
      const toolRes = await executeToolCall(richAction.type, richAction.data, sessionId, sessionUser);
      sessionDoc.messages.push({
        role: 'assistant',
        content: toolRes.result,
        timestamp: new Date()
      });
      await sessionDoc.save();

      return NextResponse.json({
        reply: toolRes.result,
        richCard: toolRes.richCard || null
      });
    }

    // 3. Check for active OpenAI keys
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && apiKey.startsWith('sk-')) {
      // Make real call to OpenAI API using native fetch
      const messagesHistory = [
        { role: 'system', content: systemPrompt },
        ...sessionDoc.messages.map((m: any) => ({ role: m.role, content: m.content }))
      ];

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: messagesHistory,
          tools: openaiToolsList,
          tool_choice: 'auto'
        })
      });

      if (res.ok) {
        const responseData = await res.json();
        const choice = responseData.choices[0];
        const assistantMessage = choice.message;

        // Check if GPT requested a tool call
        if (assistantMessage.tool_calls && assistantMessage.tool_calls.length > 0) {
          const toolCall = assistantMessage.tool_calls[0];
          const toolName = toolCall.function.name;
          const toolArgs = JSON.parse(toolCall.function.arguments);

          // Execute backend tool logic
          const toolExec = await executeToolCall(toolName, toolArgs, sessionId, sessionUser);

          sessionDoc.messages.push({
            role: 'assistant',
            content: toolExec.result,
            timestamp: new Date()
          });
          await sessionDoc.save();

          return NextResponse.json({
            reply: toolExec.result,
            richCard: toolExec.richCard || null,
            wasHandedToHuman: toolName === 'escalate_to_human'
          });
        }

        // Standard text response
        sessionDoc.messages.push({
          role: 'assistant',
          content: assistantMessage.content,
          timestamp: new Date()
        });
        await sessionDoc.save();

        return NextResponse.json({
          reply: assistantMessage.content
        });
      }
    }

    // 4. Highly Intelligent Fallback Mock Engine for zero-dependency local testing
    // Renders the exact same structured booking intake pipelines, FAQ matching, and card assets!
    let reply = "Hello! I am currently checking our clinical database. Let me help you coordinates that.";
    let richCard = null;
    let wasHandedToHuman = false;

    const query = message.toLowerCase();

    if (query.includes('book') || query.includes('appoint') || query.includes('schedule') || query.includes('visit')) {
      // Return list of available specialties or suggest first doctor
      const doc = await Doctor.findOne({ isActive: true });
      reply = "To book your appointment, let's select our featured clinical specialist. Here is our primary physician details. Would you like to schedule an intake visit with them?";
      if (doc) {
        richCard = {
          type: 'doctor',
          data: {
            _id: doc._id.toString(),
            name: doc.name,
            specialty: doc.specialty,
            avatar: doc.avatar,
            rating: doc.rating,
            consultationFee: doc.consultationFee
          }
        };
      }
    } else if (query.includes('doctor') || query.includes('specialist') || query.includes('dentist')) {
      const doc = await Doctor.findOne({ isActive: true }) || { name: 'Dr. Sarah Chiswick', specialty: 'Cosmetic Dentist', consultationFee: 5000 };
      reply = `We have experienced clinical specialists available. For general aesthetics, we highly recommend ${doc.name} (${doc.specialty}). Would you like to view their pricing or check calendar timeslots?`;
      richCard = {
        type: 'doctor',
        data: {
          _id: doc._id?.toString() || 'mock_doc_id',
          name: doc.name,
          specialty: doc.specialty,
          avatar: doc.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
          rating: doc.rating || 5.0,
          consultationFee: doc.consultationFee
        }
      };
    } else if (query.includes('service') || query.includes('treatment') || query.includes('pricing') || query.includes('cost')) {
      const serv = await Service.findOne({}) || { name: 'Cosmetic Dentistry', shortDescription: 'Transform your smile structure with bio-compatible porcelain veneer overlays.', price: { from: 15000, to: 35000 } };
      reply = "Our Swiss-standard biological preservation treatments are customized for each patient. Here are details on our primary procedures and fee structures. Would you like to schedule an intake consult?";
      richCard = {
        type: 'service',
        data: {
          _id: serv._id?.toString() || 'mock_serv_id',
          name: serv.name,
          shortDescription: serv.shortDescription,
          duration: '45-60 mins',
          price: {
            from: serv.price?.from || 15000,
            to: serv.price?.to || 35000
          }
        }
      };
    } else if (query.includes('human') || query.includes('operator') || query.includes('receptionist') || query.includes('speak')) {
      reply = "Engaging clinical human handoff protocol. Our front desk representative will takeover this console immediately. Please stand by.";
      wasHandedToHuman = true;
      sessionDoc.wasHandedToHuman = true;
      sessionDoc.outcome = 'escalated';
    } else if (query.includes('emergency') || query.includes('pain') || query.includes('hurt') || query.includes('bleeding')) {
      reply = "🚨 Emergency Alert Coordinate!\nIf you are experiencing severe dental trauma, swelling, or uncontrollable bleeding, please call our direct hotline immediately at +92 21 3456 7890. We keep emergency slots reserved daily.";
      wasHandedToHuman = true;
      sessionDoc.wasHandedToHuman = true;
      sessionDoc.outcome = 'escalated';
    } else {
      reply = "I'm Aria, your virtual care host at Marsh Clinic. I can coordinate appointments, detail cosmetic pricing scales, or connect you directly with a human front-desk team member. What would you like to explore?";
    }

    // Append Aria fallback message
    sessionDoc.messages.push({
      role: 'assistant',
      content: reply,
      timestamp: new Date()
    });
    await sessionDoc.save();

    return NextResponse.json({
      reply,
      richCard,
      wasHandedToHuman
    });

  } catch (err) {
    console.error('Chat API Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
