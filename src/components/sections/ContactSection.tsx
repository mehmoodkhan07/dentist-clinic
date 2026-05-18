'use client';

import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactSection() {
  const contacts = [
    {
      icon: <MapPin size={22} className="text-primary" />,
      label: 'Clinic Address',
      value: '12 Clifton Road, Block 5, Clifton, Karachi',
    },
    {
      icon: <Phone size={22} className="text-primary" />,
      label: 'Phone Support',
      value: '+92 21 3456 7890',
    },
    {
      icon: <Mail size={22} className="text-primary" />,
      label: 'Electronic Mail',
      value: 'hello@marshclinic.com',
    },
  ];

  return (
    <section className="w-full bg-light-gray-bg py-20 px-6 md:px-12 select-none border-b border-card-border relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Block */}
        <div className="text-center max-w-xl mb-16">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold tracking-[0.15em] uppercase px-4 py-1.5 rounded-full mb-4">
            Get in Touch
          </span>
          <h2 className="font-sans font-bold text-3xl text-text-primary mb-4">
            We Are Always Available To Support You
          </h2>
        </div>

        {/* 3-column cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
          {contacts.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-card-border rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover-lift"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                {item.icon}
              </div>

              <span className="font-sans font-bold text-xs text-text-secondary uppercase tracking-widest mb-2.5">
                {item.label}
              </span>

              <span className="font-sans font-semibold text-xs text-text-primary max-w-xs leading-relaxed select-all">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Google Maps embed iframe */}
        <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow-md border border-card-border relative">
          <iframe
            title="Clinic Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.407981504958!2d67.0315486!3d24.8156173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33c2abdc2b6df%3A0xe5102a3a5f9ccf91!2sClifton%20Karachi!5e0!3m2!1sen!2spk!4v1716035049182!5m2!1sen!2spk"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </section>
  );
}
