import bcrypt from 'bcryptjs';
import Doctor from '@/models/Doctor';
import Appointment from '@/models/Appointment';
import Service from '@/models/Service';
import AILead from '@/models/AILead';
import ChatSession from '@/models/ChatSession';
import User from '@/models/User';
import { searchKnowledgeBase } from './ragPipeline';

// 1. OpenAI Function Schemas Definition
export const openaiToolsList = [
  {
    type: 'function',
    function: {
      name: 'search_knowledge_base',
      description: 'Search Marsh Clinic FAQs, treatment costs, aftercare guidelines, address, hours, and policies.',
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Search term or clinical query' }
        },
        required: ['query']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_doctors_by_specialty',
      description: 'Get a list of available doctors for a given dental specialty.',
      parameters: {
        type: 'object',
        properties: {
          specialty: { type: 'string', description: 'Clinical specialty (e.g. Cosmetic Dentist, Orthodontics Specialist, Dental Surgeon)' }
        },
        required: ['specialty']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_available_slots',
      description: 'Check available timeslots for a doctor on a specific date.',
      parameters: {
        type: 'object',
        properties: {
          doctorId: { type: 'string', description: 'MongoDB ObjectId of the selected doctor' },
          date: { type: 'string', description: 'Selected target date formatted as YYYY-MM-DD' }
        },
        required: ['doctorId', 'date']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'book_appointment',
      description: 'Record and book a confirmed dental appointment in the database.',
      parameters: {
        type: 'object',
        properties: {
          patientName: { type: 'string', description: 'Patient first and last name' },
          patientPhone: { type: 'string', description: 'Active patient telephone number' },
          patientEmail: { type: 'string', description: 'Active patient email address' },
          doctorId: { type: 'string', description: 'MongoDB ObjectId of the selected doctor' },
          serviceId: { type: 'string', description: 'MongoDB ObjectId of the selected service' },
          date: { type: 'string', description: 'Selected date YYYY-MM-DD' },
          time: { type: 'string', description: 'Selected timeslot e.g. 10:00 AM' },
          symptoms: { type: 'string', description: 'Symptoms or concern notes entered by patient' }
        },
        required: ['patientName', 'patientPhone', 'patientEmail', 'doctorId', 'serviceId', 'date', 'time']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'capture_lead',
      description: 'Register patient details for dynamic human callback and lead generation.',
      parameters: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Patient name' },
          email: { type: 'string', description: 'Patient email (optional)' },
          phone: { type: 'string', description: 'Patient telephone number' },
          concern: { type: 'string', description: 'Specific interest or dental concern' }
        },
        required: ['name', 'phone', 'concern']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'escalate_to_human',
      description: 'Transfer this session immediately to a live human receptionist.',
      parameters: {
        type: 'object',
        properties: {
          reason: { type: 'string', description: 'Reason for human intervention escalations' }
        },
        required: ['reason']
      }
    }
  }
];

// 2. Centralized Execution Handler for AI Tool Calls
export async function executeToolCall(
  name: string,
  args: any,
  sessionId: string,
  sessionUser?: { id?: string; name?: string; email?: string; phone?: string } | null
): Promise<{ result: string; richCard?: { type: string; data: any } }> {
  try {
    if (name === 'search_knowledge_base') {
      const context = await searchKnowledgeBase(args.query);
      return { result: context };
    }

    if (name === 'get_doctors_by_specialty') {
      // Find matches in Doctor collection
      const docs = await Doctor.find({ specialty: new RegExp(args.specialty, 'i'), isActive: true });
      if (docs.length === 0) {
        return { result: `No physicians matching specialty "${args.specialty}" are registered. Advise booking with Dr. Sarah Chiswick (Cosmetic Dentist).` };
      }

      // Return text summary and first doctor as a rich card
      const summary = docs.map(d => `${d.name} (${d.specialty}) - Fee: PKR ${d.consultationFee}`).join('\n');
      return {
        result: `Found specialists:\n${summary}`,
        richCard: {
          type: 'doctor',
          data: {
            _id: docs[0]._id.toString(),
            name: docs[0].name,
            specialty: docs[0].specialty,
            avatar: docs[0].avatar,
            rating: docs[0].rating,
            consultationFee: docs[0].consultationFee
          }
        }
      };
    }

    if (name === 'get_available_slots') {
      const allSlots = [
        '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
        '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
        '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
      ];

      // Query already booked appointments for the doctor on date
      const booked = await Appointment.find({
        doctor: args.doctorId,
        appointmentDate: new Date(args.date),
        status: { $ne: 'cancelled' }
      });

      const bookedTimes = booked.map(a => a.appointmentTime);
      const available = allSlots.filter(s => !bookedTimes.includes(s));

      return {
        result: `Available timeslots for date ${args.date} are: ${available.join(', ')}`,
        richCard: {
          type: 'slots',
          data: {
            date: args.date,
            slots: available
          }
        }
      };
    }

    if (name === 'book_appointment') {
      // Retrieve doctor and service details
      const doc = await Doctor.findById(args.doctorId);
      const serv = await Service.findById(args.serviceId);

      // Create new Mongoose appointment document
      const randomSuf = Math.floor(1000 + Math.random() * 9000);
      const bookingRef = `APT-2026-${randomSuf}`;

      // Retrieve or create User for the patient binding
      let patientId = sessionUser?.id;
      if (!patientId) {
        const email = (args.patientEmail || `guest_${Date.now()}_${Math.floor(Math.random() * 1000)}@marshclinic.com`).toLowerCase();
        let user = await User.findOne({ email });
        if (!user) {
          const salt = await bcrypt.genSalt(10);
          const hashedPassword = await bcrypt.hash(Math.random().toString(36).slice(-10), salt);
          user = await User.create({
            name: args.patientName || 'Guest Patient',
            email,
            password: hashedPassword,
            phone: args.patientPhone || '',
            role: 'patient',
            provider: 'credentials',
            isActive: true,
            isVerified: false
          });
        }
        patientId = user._id.toString();
      }

      const newApp = await Appointment.create({
        appointmentId: bookingRef,
        patient: patientId,
        doctor: args.doctorId,
        service: args.serviceId,
        appointmentDate: new Date(args.date),
        appointmentTime: args.time,
        type: 'in-person',
        symptoms: args.symptoms || 'Intake scheduled via AI Assistant',
        fee: doc?.consultationFee || 2000,
        status: 'pending'
      });

      // Update session statistics
      await ChatSession.findOneAndUpdate(
        { sessionId },
        { 
          outcome: 'booked',
          appointmentId: newApp._id
        }
      );

      return {
        result: `Appointment scheduled successfully! Booking ID: ${bookingRef}`,
        richCard: {
          type: 'summary',
          data: {
            appointmentId: bookingRef,
            doctorName: doc?.name || 'Marsh Specialist',
            serviceName: serv?.name || 'General Treatment',
            date: args.date,
            time: args.time,
            fee: doc?.consultationFee || 2000
          }
        }
      };
    }

    if (name === 'capture_lead') {
      // Determine lead score dynamically
      let score = 30; // base score for name + phone
      if (args.email) score += 10;
      if (args.concern.length > 10) score += 20;

      const newLead = await AILead.create({
        name: args.name,
        email: args.email || '',
        phone: args.phone,
        concern: args.concern,
        source: 'chatbot',
        sessionId,
        score,
        scoreBreakdown: {
          hasPhone: true,
          hasEmail: !!args.email,
          specificConcern: args.concern.length > 12,
          urgency: args.concern.toLowerCase().includes('pain') ? 'high' : 'low',
          engagementLevel: 4
        },
        status: 'new'
      });

      // Bind lead to chat session
      await ChatSession.findOneAndUpdate(
        { sessionId },
        { 
          outcome: 'lead_captured',
          leadId: newLead._id
        }
      );

      return { result: 'Information securely recorded. A clinic representative will contact you directly.' };
    }

    if (name === 'escalate_to_human') {
      await ChatSession.findOneAndUpdate(
        { sessionId },
        { 
          outcome: 'escalated',
          wasHandedToHuman: true
        }
      );
      return { result: 'Human handoff protocol engaged.' };
    }

    // Dynamic UI client-card selection tool pipes
    if (name === 'select_doctor') {
      const doctorId = args._id || args.id;
      const doc = await Doctor.findById(doctorId);
      if (!doc) {
        return { result: 'Physician specialist not found.' };
      }

      const targetDate = '2026-05-18';
      const allSlots = [
        '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
        '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
        '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
      ];

      const booked = await Appointment.find({
        doctor: doc._id,
        appointmentDate: new Date(targetDate),
        status: { $ne: 'cancelled' }
      });

      const bookedTimes = booked.map(a => a.appointmentTime);
      const available = allSlots.filter(s => !bookedTimes.includes(s));

      return {
        result: `Splendid choice! Let's schedule your intake session with ${doc.name} (${doc.specialty}) on ${targetDate}. Please click one of the available timeslots below to continue:`,
        richCard: {
          type: 'slots',
          data: {
            doctorId: doc._id.toString(),
            doctorName: doc.name,
            date: targetDate,
            slots: available.slice(0, 8)
          }
        }
      };
    }

    if (name === 'select_slot') {
      const doctorId = args.doctorId;
      const doc = await Doctor.findById(doctorId);
      const serv = await Service.findOne({ isActive: true });

      return {
        result: `Perfect! You have selected the timeslot ${args.time} on ${args.date} with ${args.doctorName || doc?.name || 'our dentist'}. To finalize this in-person appointment log, please confirm the booking detail block below:`,
        richCard: {
          type: 'summary',
          data: {
            doctorId: doctorId,
            doctorName: args.doctorName || doc?.name || 'our dentist',
            serviceId: serv?._id?.toString() || 'mock_service_id',
            serviceName: serv?.name || 'General Oral Care',
            date: args.date,
            time: args.time,
            fee: doc?.consultationFee || 2000
          }
        }
      };
    }

    if (name === 'confirm_booking') {
      // Use the logged-in session user if available; otherwise fall back to DB lookup
      let patientName: string;
      let patientPhone: string;
      let patientEmail: string;

      if (sessionUser?.id) {
        // Re-fetch fresh profile from DB to get latest name/phone
        const dbPatient = await User.findById(sessionUser.id).select('name phone email').lean() as any;
        patientName = dbPatient?.name || sessionUser.name || 'Guest Patient';
        patientPhone = dbPatient?.phone || sessionUser.phone || 'Not provided';
        patientEmail = dbPatient?.email || sessionUser.email || '';
      } else {
        // Not logged in — use args provided by chatbot conversation
        patientName = args.patientName || 'Guest Patient';
        patientPhone = args.patientPhone || 'Not provided';
        patientEmail = args.patientEmail || '';
      }

      // Forward to central booking logic
      const doc = await Doctor.findById(args.doctorId);
      const serv = await Service.findById(args.serviceId);

      const randomSuf = Math.floor(1000 + Math.random() * 9000);
      const bookingRef = `APT-2026-${randomSuf}`;

      // Retrieve or create User for the patient binding
      let patientId = sessionUser?.id;
      if (!patientId) {
        const email = (patientEmail || `guest_${Date.now()}_${Math.floor(Math.random() * 1000)}@marshclinic.com`).toLowerCase();
        let user = await User.findOne({ email });
        if (!user) {
          const salt = await bcrypt.genSalt(10);
          const hashedPassword = await bcrypt.hash(Math.random().toString(36).slice(-10), salt);
          user = await User.create({
            name: patientName,
            email,
            password: hashedPassword,
            phone: patientPhone || '',
            role: 'patient',
            provider: 'credentials',
            isActive: true,
            isVerified: false
          });
        }
        patientId = user._id.toString();
      }

      const newApp = await Appointment.create({
        appointmentId: bookingRef,
        patient: patientId,
        doctor: args.doctorId,
        service: args.serviceId || serv?._id,
        appointmentDate: new Date(args.date),
        appointmentTime: args.time,
        type: 'in-person',
        symptoms: 'Intake scheduled via Aria AI Receptionist',
        fee: doc?.consultationFee || args.fee || 2000,
        status: 'pending'
      });

      await ChatSession.findOneAndUpdate(
        { sessionId },
        { 
          outcome: 'booked',
          appointmentId: newApp._id
        }
      );

      return {
        result: `🎉 Huzzah! Your clinical intake session with ${doc?.name || args.doctorName} has been successfully scheduled! Your Booking Ref ID is: ${bookingRef}. We look forward to seeing you!`,
        richCard: {
          type: 'summary',
          data: {
            appointmentId: bookingRef,
            doctorName: doc?.name || args.doctorName,
            serviceName: serv?.name || args.serviceName || 'General Oral Care',
            date: args.date,
            time: args.time,
            fee: doc?.consultationFee || args.fee || 2000,
            isConfirmed: true
          }
        }
      };
    }

    return { result: 'Unknown tool requested.' };
  } catch (err) {
    console.error(`Tool execution failure for "${name}":`, err);
    return { result: 'Failed to execute requested clinical operations. Advise booking via support hotline.' };
  }
}
