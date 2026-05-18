'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to submit contact message');
      } else {
        setSuccess(true);
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-6xl mx-auto flex flex-col gap-16 text-left">
        
        {/* Header Segment */}
        <div className="border-b border-card-border pb-10 flex flex-col gap-3">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            CONNECT WITH OUR SPECIALISTS
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-text-primary leading-tight font-normal">
            Clinic Coordinates & Intake
          </h1>
          <p className="font-sans text-sm text-text-secondary max-w-xl leading-relaxed mt-2">
            Reach our Clifton clinic through direct lines, digital inquiries, or secure booking requests.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form (7/12 width) */}
          <div className="lg:col-span-7 bg-white border border-card-border rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="font-sans font-bold text-base text-text-primary mb-6">
              Clinical Inquiry Form
            </h2>

            {success && (
              <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-xl flex items-center gap-3 text-xs text-success font-semibold">
                <CheckCircle2 size={16} />
                <span>Message sent successfully! Our team will contact you within 2 hours.</span>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-center gap-3 text-xs text-danger font-semibold">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-text-primary">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Adrian Miller"
                    className="w-full bg-light-gray-bg border-b border-card-border focus:border-primary outline-none py-3 px-4 text-xs text-text-primary transition-all rounded-lg"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-text-primary">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="patient@email.com"
                    className="w-full bg-light-gray-bg border-b border-card-border focus:border-primary outline-none py-3 px-4 text-xs text-text-primary transition-all rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-text-primary">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 3XX XXXXXXX"
                    className="w-full bg-light-gray-bg border-b border-card-border focus:border-primary outline-none py-3 px-4 text-xs text-text-primary transition-all rounded-lg"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-text-primary">Subject</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Inquiry Type"
                    className="w-full bg-light-gray-bg border-b border-card-border focus:border-primary outline-none py-3 px-4 text-xs text-text-primary transition-all rounded-lg"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Message / Case Notes</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your orthodontic or dental concerns..."
                  className="w-full bg-light-gray-bg border-b border-card-border focus:border-primary outline-none py-3 px-4 text-xs text-text-primary transition-all resize-none rounded-lg"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs py-3.5 px-8 rounded-full flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 self-start mt-2 cursor-pointer disabled:bg-primary/50"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={13} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Right Column: Info & Map (5/12 width) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Direct Coordinates card */}
            <div className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
              <h2 className="font-sans font-bold text-base text-text-primary pb-3 border-b border-card-border/55">
                Direct Coordinates
              </h2>
              
              <div className="flex flex-col gap-5 text-sm text-text-secondary">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <MapPin size={15} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sans font-bold text-xs text-text-primary">Physical Site</span>
                    <span className="text-xs leading-relaxed mt-1">12 Clifton Road, Block 5, Clifton, Karachi</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <Phone size={15} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sans font-bold text-xs text-text-primary">Phone Lines</span>
                    <span className="text-xs leading-relaxed mt-1">+92 21 3456 7890</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <Mail size={15} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sans font-bold text-xs text-text-primary">Email Portals</span>
                    <span className="text-xs leading-relaxed mt-1">hello@marshclinic.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <Clock size={15} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sans font-bold text-xs text-text-primary">Consulting Slots</span>
                    <span className="text-xs leading-relaxed mt-1">Mon - Sat: 09:00 AM - 06:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Architectural Grid Map Drawing */}
            <div className="bg-bone border border-card-border rounded-3xl p-6 flex flex-col gap-4 shadow-sm relative overflow-hidden select-none">
              <div className="flex items-center justify-between pb-3 border-b border-card-border/50">
                <span className="text-[9px] font-sans font-bold text-text-secondary tracking-widest uppercase">SITE PLAN COORDINATES</span>
                <span className="text-[9px] font-mono text-primary font-bold">24.8138° N, 67.0309° E</span>
              </div>

              {/* Minimalist SVG Blueprint */}
              <div className="w-full h-44 bg-light-gray-bg border border-card-border rounded-2xl relative overflow-hidden flex items-center justify-center mt-2">
                <svg className="w-full h-full text-travertine/40" viewBox="0 0 400 200" fill="none">
                  {/* Grid Lines */}
                  <line x1="50" y1="0" x2="50" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="100" y1="0" x2="100" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="150" y1="0" x2="150" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="200" y1="0" x2="200" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="250" y1="0" x2="250" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="300" y1="0" x2="300" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="350" y1="0" x2="350" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  
                  <line x1="0" y1="40" x2="400" y2="40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="0" y1="80" x2="400" y2="80" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="0" y1="120" x2="400" y2="120" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="0" y1="160" x2="400" y2="160" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />

                  {/* Avenues Drawing */}
                  <path d="M 0 100 Q 200 80 400 100" stroke="currentColor" strokeWidth="3" />
                  <path d="M 120 0 Q 140 100 120 200" stroke="currentColor" strokeWidth="3" />
                  <path d="M 280 0 Q 260 100 280 200" stroke="currentColor" strokeWidth="3" />

                  {/* Plots blocks */}
                  <rect x="30" y="20" width="60" height="40" rx="3" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="0.5" />
                  <rect x="310" y="20" width="60" height="40" rx="3" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="0.5" />
                  <rect x="30" y="140" width="60" height="40" rx="3" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="0.5" />
                  <rect x="310" y="140" width="60" height="40" rx="3" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="0.5" />

                  {/* Compass markings */}
                  <circle cx="360" cy="40" r="15" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="360" y1="20" x2="360" y2="60" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="340" y1="40" x2="380" y2="40" stroke="currentColor" strokeWidth="0.5" />
                  <text x="357" y="31" fill="currentColor" fontSize="8" fontWeight="bold" fontFamily="sans-serif">N</text>

                  {/* Clinic indicator target */}
                  <circle cx="200" cy="95" r="7" className="fill-primary/20 stroke-primary" strokeWidth="1.5" />
                  <circle cx="200" cy="95" r="2.5" className="fill-primary animate-ping" />
                  <circle cx="200" cy="95" r="2" className="fill-primary" />
                </svg>

                {/* Locator floating label */}
                <div className="absolute top-[65px] left-[215px] bg-primary text-white font-sans font-bold text-[9px] px-2 py-1 rounded shadow-md uppercase tracking-wider">
                  Marsh Clinic
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
