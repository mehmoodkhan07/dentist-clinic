'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  Sparkles, User, Calendar, FileText, CheckCircle2, 
  ArrowLeft, ArrowRight, Video, MapPin, Star, AlertCircle 
} from 'lucide-react';
import Link from 'next/link';

interface ServiceType {
  _id: string;
  name: string;
  shortDescription: string;
  price: { from: number; to: number };
}

interface DoctorType {
  _id: string;
  name: string;
  specialty: string;
  avatar: string;
  rating: number;
  consultationFee: number;
}

function AppointmentContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Booking states
  const [step, setStep] = useState(1);
  const [services, setServices] = useState<ServiceType[]>([]);
  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Selections
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorType | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [consultType, setConsultType] = useState<'in-person' | 'video'>('in-person');
  const [symptoms, setSymptoms] = useState('');
  const [patientNotes, setPatientNotes] = useState('');
  
  // Submit state
  const [submitLoading, setSubmitLoading] = useState(false);
  const [successBooking, setSuccessBooking] = useState<any | null>(null);

  // Load Services and Doctors on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [servicesRes, doctorsRes] = await Promise.all([
          fetch('/api/services'),
          fetch('/api/doctors'),
        ]);

        const servicesData = await servicesRes.json();
        const doctorsData = await doctorsRes.json();

        setServices(servicesData.services || fallbackServices);
        setDoctors(doctorsData.doctors || fallbackDoctors);
        
        // Auto-select doctor from query param if present
        const queryDoctorId = searchParams.get('doctor');
        if (queryDoctorId && doctorsData.doctors) {
          const matchedDoc = doctorsData.doctors.find((d: any) => d._id === queryDoctorId);
          if (matchedDoc) {
            setSelectedDoctor(matchedDoc);
            setStep(2); // Jump past service selection or let them see
          }
        }
      } catch (err) {
        setServices(fallbackServices);
        setDoctors(fallbackDoctors);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [searchParams]);

  const fallbackServices = [
    { _id: 's1', name: 'Cosmetic Dentistry', shortDescription: 'Porcelain veneers and bonding restore visual aesthetics.', price: { from: 1500, to: 5000 } },
    { _id: 's2', name: 'Teeth Whitening', shortDescription: 'Clinically supervised laser bleaching protocols.', price: { from: 1000, to: 3000 } },
    { _id: 's3', name: 'Dental Implants', shortDescription: 'Titanium anchors permanently restore missing teeth structures.', price: { from: 5000, to: 15000 } },
  ];

  const fallbackDoctors = [
    { _id: 'doc1', name: 'Dr. Sarah Chiswick', specialty: 'Cosmetic Dentist', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400', rating: 5, consultationFee: 2000 },
    { _id: 'doc2', name: 'Dr. Aaron Vance', specialty: 'Orthodontics Specialist', avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400', rating: 4.9, consultationFee: 2500 },
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  ];

  const handleNext = () => {
    if (step === 1 && !selectedService) {
      setError('Please choose a specialized dental service');
      return;
    }
    if (step === 2 && !selectedDoctor) {
      setError('Please select a specialist doctor');
      return;
    }
    if (step === 3 && (!selectedDate || !selectedTime)) {
      setError('Please choose both appointment date and time slot');
      return;
    }
    setError('');
    setStep(step + 1);
  };

  const handleBack = () => {
    setError('');
    setStep(step - 1);
  };

  const handleConfirm = async () => {
    if (status !== 'authenticated') {
      router.push(`/login?callbackUrl=/appointment`);
      return;
    }

    setSubmitLoading(true);
    setError('');

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: selectedDoctor?._id,
          serviceId: selectedService?._id || services[0]?._id,
          appointmentDate: selectedDate,
          appointmentTime: selectedTime,
          type: consultType,
          symptoms,
          patientNotes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to submit appointment');
      } else {
        setSuccessBooking(data.appointment);
      }
    } catch (err) {
      setError('An unexpected error occurred during appointment confirmation.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light-gray-bg flex items-center justify-center select-none py-20">
        <div className="flex flex-col items-center">
          <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-text-secondary mt-3">Loading scheduler data...</span>
        </div>
      </div>
    );
  }

  // Final Success Page Display
  if (successBooking) {
    return (
      <div className="min-h-screen bg-light-gray-bg flex items-center justify-center py-20 px-6 select-none">
        <div className="w-full max-w-md bg-white rounded-3xl border border-card-border p-8 md:p-10 text-center shadow-xl">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center text-success mx-auto mb-6">
            <CheckCircle2 size={32} className="animate-bounce" />
          </div>

          <h2 className="font-sans font-bold text-2xl text-text-primary">
            Appointment Confirmed!
          </h2>
          <p className="font-sans text-xs text-text-secondary mt-1 max-w-xs mx-auto">
            Your booking reference has been successfully registered. Email confirmation has been dispatched.
          </p>

          {/* Reference Receipt Grid */}
          <div className="bg-light-gray-bg border border-card-border rounded-2xl p-5 my-6 text-left flex flex-col gap-3 font-sans">
            <div className="flex justify-between items-center text-xs">
              <span className="text-text-secondary">Booking ID:</span>
              <span className="font-mono font-bold text-text-primary">{successBooking.appointmentId}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-text-secondary">Specialist:</span>
              <span className="font-semibold text-text-primary">{selectedDoctor?.name}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-text-secondary">Date / Time:</span>
              <span className="font-semibold text-text-primary">{new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {selectedTime}</span>
            </div>
            <div className="flex justify-between items-center text-xs border-t border-card-border/60 pt-3 mt-1">
              <span className="text-text-secondary">Consultation Fee:</span>
              <span className="font-bold text-primary">PKR {successBooking.fee}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href="/dashboard"
              className="w-full bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs py-3.5 rounded-full shadow-md transition-all cursor-pointer flex items-center justify-center"
            >
              Go to Patient Dashboard
            </Link>
            <Link
              href="/"
              className="w-full border border-card-border hover:bg-light-gray-bg text-text-primary font-sans font-semibold text-xs py-3.5 rounded-full transition-all cursor-pointer flex items-center justify-center"
            >
              Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const stepsIndicators = [
    { num: 1, label: 'Service', icon: <Sparkles size={14} /> },
    { num: 2, label: 'Specialist', icon: <User size={14} /> },
    { num: 3, label: 'Schedule', icon: <Calendar size={14} /> },
    { num: 4, label: 'Details', icon: <FileText size={14} /> },
    { num: 5, label: 'Confirm', icon: <CheckCircle2 size={14} /> },
  ];

  return (
    <div className="min-h-screen bg-light-gray-bg py-16 px-6 relative z-10 flex items-center justify-center">
      <div className="w-full max-w-4xl bg-white border border-card-border rounded-3xl shadow-xl p-6 sm:p-8 flex flex-col">
        
        {/* Step Indicator Headers */}
        <div className="w-full grid grid-cols-5 gap-2 sm:gap-4 mb-10 select-none">
          {stepsIndicators.map((s) => (
            <div key={s.num} className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  step === s.num
                    ? 'bg-primary border-primary text-white shadow-md'
                    : step > s.num
                    ? 'bg-primary/10 border-primary/20 text-primary'
                    : 'bg-light-gray-bg border-card-border text-text-secondary'
                }`}
              >
                {s.icon}
              </div>
              <span className="hidden sm:block font-sans font-semibold text-[10px] text-text-secondary mt-2">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Dynamic Error alert */}
        {error && (
          <div className="mb-6 p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-center gap-2.5 text-xs text-danger select-none">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Dynamic Multi-Step Subpages */}
        <div className="flex-grow min-h-[300px] mb-8 text-left">
          
          {/* STEP 1: Select specialized service */}
          {step === 1 && (
            <div className="flex flex-col">
              <h2 className="font-sans font-bold text-lg text-text-primary mb-5 select-none">
                Step 1: Select Specialized Treatment
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {services.map((serv) => (
                  <button
                    key={serv._id}
                    onClick={() => {
                      setSelectedService(serv);
                      setError('');
                    }}
                    className={`p-5 rounded-2xl border text-left flex flex-col transition-all duration-300 cursor-pointer ${
                      selectedService?._id === serv._id
                        ? 'bg-primary/5 border-primary shadow-sm'
                        : 'bg-light-gray-bg border-card-border hover:bg-white'
                    }`}
                  >
                    <span className="font-sans font-bold text-sm text-text-primary mb-2">
                      {serv.name}
                    </span>
                    <p className="font-sans text-[11px] text-text-secondary leading-relaxed mb-4">
                      {serv.shortDescription}
                    </p>
                    <span className="text-[10px] font-bold text-primary mt-auto">
                      Pricing: From PKR {serv.price?.from || 1000}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Select specialist doctor */}
          {step === 2 && (
            <div className="flex flex-col">
              <h2 className="font-sans font-bold text-lg text-text-primary mb-5 select-none">
                Step 2: Choose Dental Specialist
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {doctors.map((doc) => (
                  <button
                    key={doc._id}
                    onClick={() => {
                      setSelectedDoctor(doc);
                      setError('');
                    }}
                    className={`p-4 rounded-2xl border text-left flex items-center gap-4 transition-all duration-300 cursor-pointer ${
                      selectedDoctor?._id === doc._id
                        ? 'bg-primary/5 border-primary shadow-sm'
                        : 'bg-light-gray-bg border-card-border hover:bg-white'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden border border-card-border shrink-0">
                      <img src={doc.avatar} alt={doc.name} className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-sans font-bold text-sm text-text-primary">{doc.name}</span>
                      <span className="text-[9px] font-bold text-primary uppercase mt-0.5">{doc.specialty}</span>
                      
                      <div className="flex items-center gap-1.5 mt-2">
                        <div className="flex items-center text-warning">
                          <Star size={10} fill="currentColor" />
                        </div>
                        <span className="font-sans font-semibold text-[9px] text-text-primary">{doc.rating.toFixed(1)}</span>
                        <span className="text-[9px] text-text-secondary/50">Consult Fee: PKR {doc.consultationFee}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Select Date & Time slots */}
          {step === 3 && (
            <div className="flex flex-col">
              <h2 className="font-sans font-bold text-lg text-text-primary mb-5 select-none">
                Step 3: Select Available Coordinates
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Date input */}
                <div className="md:col-span-5 flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-text-primary px-1">
                    Select Target Date
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setError('');
                    }}
                    className="w-full bg-light-gray-bg border border-card-border rounded-xl py-3 px-4 text-sm text-text-primary outline-none focus:border-primary transition-colors"
                  />
                </div>

                {/* Time slot grid */}
                <div className="md:col-span-7 flex flex-col">
                  <label className="font-sans text-xs font-semibold text-text-primary px-1 mb-2">
                    Select Available Timeslot
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => {
                          setSelectedTime(time);
                          setError('');
                        }}
                        className={`py-2 rounded-lg border text-[10px] font-semibold transition-all duration-300 cursor-pointer ${
                          selectedTime === time
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-light-gray-bg border-card-border text-text-secondary hover:bg-card-border/10'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Symptoms & Consult type */}
          {step === 4 && (
            <div className="flex flex-col">
              <h2 className="font-sans font-bold text-lg text-text-primary mb-5 select-none">
                Step 4: Consultation Modality & Symptoms
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Consultation type toggle */}
                <div className="md:col-span-5 flex flex-col gap-2">
                  <label className="font-sans text-xs font-semibold text-text-primary px-1">
                    Modality Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setConsultType('in-person')}
                      className={`py-3 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                        consultType === 'in-person'
                          ? 'bg-primary text-white border-primary shadow-sm'
                          : 'bg-light-gray-bg border-card-border text-text-secondary hover:bg-card-border/10'
                      }`}
                    >
                      <MapPin size={13} />
                      <span>Clinic Visit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConsultType('video')}
                      className={`py-3 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                        consultType === 'video'
                          ? 'bg-primary text-white border-primary shadow-sm'
                          : 'bg-light-gray-bg border-card-border text-text-secondary hover:bg-card-border/10'
                      }`}
                    >
                      <Video size={13} />
                      <span>Video Consult</span>
                    </button>
                  </div>
                </div>

                {/* Symptoms description text */}
                <div className="md:col-span-7 flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-text-primary px-1">
                    Describe Symptoms / Clinical Inquiries
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Enter toothaches, swelling, or general questions..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    className="w-full bg-light-gray-bg border border-card-border rounded-xl py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

              </div>
            </div>
          )}

          {/* STEP 5: Summary review confirmation */}
          {step === 5 && (
            <div className="flex flex-col">
              <h2 className="font-sans font-bold text-lg text-text-primary mb-5 select-none">
                Step 5: Review Booking Summary
              </h2>

              <div className="bg-light-gray-bg border border-card-border rounded-2xl p-5 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-xs select-none">
                <div className="flex flex-col gap-4 text-left">
                  <div className="flex flex-col">
                    <span className="text-text-secondary">Specialist:</span>
                    <span className="font-bold text-text-primary text-sm mt-0.5">{selectedDoctor?.name}</span>
                    <span className="text-[10px] text-text-secondary mt-0.5">{selectedDoctor?.specialty}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-text-secondary">Date / Time Coordinates:</span>
                    <span className="font-bold text-text-primary text-sm mt-0.5">
                      {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} at {selectedTime}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-4 text-left border-t sm:border-t-0 sm:border-l border-card-border/60 pt-4 sm:pt-0 sm:pl-6">
                  <div className="flex flex-col">
                    <span className="text-text-secondary">Modality Type:</span>
                    <span className="font-bold text-text-primary capitalize mt-0.5">{consultType} Consultation</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-text-secondary">Consultation Fee:</span>
                    <span className="font-bold text-primary text-sm mt-0.5">PKR {selectedDoctor?.consultationFee}</span>
                  </div>
                </div>
              </div>

              {/* Login gate indicator for guest bookings */}
              {status !== 'authenticated' && (
                <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl flex items-start gap-2.5 text-xs text-text-primary select-none">
                  <AlertCircle size={16} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Authentication Required</p>
                    <p className="text-[10px] text-text-secondary mt-0.5">Please sign in to register your patient records. Tapping confirm will route you to our sign-in portals.</p>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer Navigation Buttons */}
        <div className="w-full border-t border-card-border pt-6 flex items-center justify-between select-none">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="flex items-center gap-2 font-sans font-semibold text-xs text-text-secondary hover:text-primary transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button
              onClick={handleNext}
              className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3 px-7 flex items-center gap-2 hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <button
              onClick={handleConfirm}
              disabled={submitLoading}
              className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3 px-8 hover:shadow-lg transition-all duration-300 cursor-pointer disabled:bg-primary/50 flex items-center gap-2"
            >
              {submitLoading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span>Confirm Appointment</span>
              )}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

export default function AppointmentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-light-gray-bg flex items-center justify-center py-20 select-none">
        <div className="flex flex-col items-center">
          <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-text-secondary mt-3">Syncing scheduling portal...</span>
        </div>
      </div>
    }>
      <AppointmentContent />
    </Suspense>
  );
}
