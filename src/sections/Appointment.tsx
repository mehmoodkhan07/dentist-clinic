'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const formSchema = z.object({
  fullName: z.string().min(2, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Required'),
  department: z.string().min(1, 'Required'),
  doctor: z.string().min(1, 'Required'),
  day: z.string().min(1, 'DD').max(2),
  month: z.string().min(1, 'MM').max(2),
  year: z.string().min(4, 'YYYY').max(4),
  time: z.string().min(1, 'Required'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function Appointment() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sending' | 'received'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      department: '',
      doctor: '',
      day: '',
      month: '',
      year: '',
      time: '',
      message: '',
    }
  });

  const onSubmit = async (data: FormData) => {
    setSubmitStatus('sending');
    
    // Combine day/month/year to match backend date contract
    const formattedDate = `${data.year}-${data.month.padStart(2, '0')}-${data.day.padStart(2, '0')}`;
    
    const payload = {
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      department: data.department,
      doctor: data.doctor,
      date: formattedDate,
      time: data.time,
      message: data.message || '',
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (response.ok) {
        setSubmitStatus('received');
        reset();
        // Reset status back to idle after 5 seconds
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        console.error('Failed to submit');
        setSubmitStatus('idle');
      }
    } catch (error) {
      console.error(error);
      setSubmitStatus('idle');
    }
  };

  return (
    <section 
      id="appointment" 
      className="relative py-36 bg-warm-white overflow-hidden flex flex-col items-center"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="max-w-xl mb-24">
          <span className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-travertine mb-6 block">
            SECTION 05 // INTAKE SHEET
          </span>
          <h2 className="font-display text-[3.8rem] text-oxide leading-[1.05] mb-6">
            Appointment Intake
          </h2>
          <p className="font-body text-base text-oxide/80 leading-[1.8]">
            Complete the clinical record sheet below. A scheduling coordinate representative will confirm your allocation within 24 hours.
          </p>
        </div>

        {/* Intensely Minimalist Swiss/Passport Intake Form */}
        <form 
          onSubmit={handleSubmit(onSubmit)} 
          className="w-full space-y-12 relative"
        >
          {/* Row 1: Full Name & Email side-by-side on shared baseline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {/* Full Name */}
            <div className="flex flex-col gap-2 relative">
              <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-travertine">
                01 / FULL NAME
              </span>
              <input 
                type="text"
                {...register('fullName')}
                placeholder="Enter full name"
                className="w-full bg-transparent border-b border-travertine focus:border-b-2 focus:border-oxide rounded-none py-2 text-base text-oxide placeholder:text-travertine/40 outline-none transition-all duration-150"
              />
              {errors.fullName && (
                <span className="absolute right-0 bottom-2 font-mono text-[0.6rem] text-clinic-red tracking-wider uppercase">
                  {errors.fullName.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2 relative">
              <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-travertine">
                02 / ELECTRONIC EMAIL
              </span>
              <input 
                type="email"
                {...register('email')}
                placeholder="name@domain.com"
                className="w-full bg-transparent border-b border-travertine focus:border-b-2 focus:border-oxide rounded-none py-2 text-base text-oxide placeholder:text-travertine/40 outline-none transition-all duration-150"
              />
              {errors.email && (
                <span className="absolute right-0 bottom-2 font-mono text-[0.6rem] text-clinic-red tracking-wider uppercase">
                  {errors.email.message}
                </span>
              )}
            </div>
          </div>

          {/* Row 2: Phone & Department Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {/* Phone */}
            <div className="flex flex-col gap-2 relative">
              <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-travertine">
                03 / CONTACT TELEPHONE
              </span>
              <input 
                type="tel"
                {...register('phone')}
                placeholder="+92 000 0000000"
                className="w-full bg-transparent border-b border-travertine focus:border-b-2 focus:border-oxide rounded-none py-2 text-base text-oxide placeholder:text-travertine/40 outline-none transition-all duration-150"
              />
              {errors.phone && (
                <span className="absolute right-0 bottom-2 font-mono text-[0.6rem] text-clinic-red tracking-wider uppercase">
                  {errors.phone.message}
                </span>
              )}
            </div>

            {/* Department Selector */}
            <div className="flex flex-col gap-2 relative">
              <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-travertine">
                04 / PROCEDURAL CLINIC
              </span>
              <select 
                {...register('department')}
                className="w-full bg-transparent border-b border-travertine focus:border-b-2 focus:border-oxide rounded-none py-2 text-base text-oxide outline-none transition-all duration-150 cursor-pointer appearance-none"
              >
                <option value="" disabled className="text-travertine/40">Select clinical target</option>
                <option value="Cosmetic Dentistry">Cosmetic Dentistry</option>
                <option value="Dental Implants">Dental Implants</option>
                <option value="Orthodontics & Aligners">Orthodontics & Aligners</option>
                <option value="Surgical Endodontics">Surgical Endodontics</option>
              </select>
              {errors.department && (
                <span className="absolute right-0 bottom-2 font-mono text-[0.6rem] text-clinic-red tracking-wider uppercase">
                  {errors.department.message}
                </span>
              )}
            </div>
          </div>

          {/* Row 3: Preferred Doctor & Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {/* Preferred Doctor */}
            <div className="flex flex-col gap-2 relative">
              <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-travertine">
                05 / CLINICAL FACULTY INDIVIDUAL
              </span>
              <select 
                {...register('doctor')}
                className="w-full bg-transparent border-b border-travertine focus:border-b-2 focus:border-oxide rounded-none py-2 text-base text-oxide outline-none transition-all duration-150 cursor-pointer appearance-none"
              >
                <option value="" disabled className="text-travertine/40">Select faculty advisor</option>
                <option value="Dr. Sarah Jenkins">Dr. Sarah Jenkins — Chief Orthodontist</option>
                <option value="Dr. Michael Chen">Dr. Michael Chen — Chief Implantologist</option>
                <option value="Dr. Emily Carter">Dr. Emily Carter — Cosmetic Specialist</option>
              </select>
              {errors.doctor && (
                <span className="absolute right-0 bottom-2 font-mono text-[0.6rem] text-clinic-red tracking-wider uppercase">
                  {errors.doctor.message}
                </span>
              )}
            </div>

            {/* Time selection */}
            <div className="flex flex-col gap-2 relative">
              <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-travertine">
                06 / PREFERRED HOUR
              </span>
              <input 
                type="time"
                {...register('time')}
                className="w-full bg-transparent border-b border-travertine focus:border-b-2 focus:border-oxide rounded-none py-2 text-base text-oxide outline-none transition-all duration-150 cursor-pointer"
              />
              {errors.time && (
                <span className="absolute right-0 bottom-2 font-mono text-[0.6rem] text-clinic-red tracking-wider uppercase">
                  {errors.time.message}
                </span>
              )}
            </div>
          </div>

          {/* Row 4: Day/Month/Year trio of inputs side by side + Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 items-end">
            {/* Date Selector trio of inputs */}
            <div className="flex flex-col gap-2 relative">
              <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-travertine">
                07 / CHRONOLOGICAL ALLOCATION DATE
              </span>
              <div className="grid grid-cols-3 gap-4 items-center py-2 border-b border-travertine focus-within:border-b-2 focus-within:border-oxide transition-all duration-150">
                {/* Day */}
                <div className="flex items-center gap-1.5 justify-start">
                  <span className="font-mono text-[0.65rem] text-travertine select-none">DD:</span>
                  <input 
                    type="text"
                    maxLength={2}
                    placeholder="25"
                    {...register('day')}
                    className="w-full bg-transparent text-base text-oxide outline-none placeholder:text-travertine/30 font-mono"
                  />
                </div>
                {/* Month */}
                <div className="flex items-center gap-1.5 justify-start">
                  <span className="font-mono text-[0.65rem] text-travertine select-none">MM:</span>
                  <input 
                    type="text"
                    maxLength={2}
                    placeholder="05"
                    {...register('month')}
                    className="w-full bg-transparent text-base text-oxide outline-none placeholder:text-travertine/30 font-mono"
                  />
                </div>
                {/* Year */}
                <div className="flex items-center gap-1.5 justify-start">
                  <span className="font-mono text-[0.65rem] text-travertine select-none">YYYY:</span>
                  <input 
                    type="text"
                    maxLength={4}
                    placeholder="2026"
                    {...register('year')}
                    className="w-full bg-transparent text-base text-oxide outline-none placeholder:text-travertine/30 font-mono"
                  />
                </div>
              </div>
              {(errors.day || errors.month || errors.year) && (
                <span className="absolute right-0 bottom-2 font-mono text-[0.6rem] text-clinic-red tracking-wider uppercase">
                  INVALID DATE
                </span>
              )}
            </div>

            {/* Optional message input */}
            <div className="flex flex-col gap-2 relative">
              <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-travertine">
                08 / ANNOTATION REMARKS
              </span>
              <input 
                type="text"
                {...register('message')}
                placeholder="Optional notes or requirements"
                className="w-full bg-transparent border-b border-travertine focus:border-b-2 focus:border-oxide rounded-none py-2 text-base text-oxide placeholder:text-travertine/40 outline-none transition-all duration-150"
              />
            </div>
          </div>

          {/* Submit Action Button — full-width, zero border radius, oxide background, warm-white text */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={submitStatus !== 'idle'}
              className="w-full bg-oxide text-warm-white py-6 px-8 select-none font-sans text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:opacity-90 disabled:opacity-100 flex items-center justify-center min-h-[70px]"
              data-cursor="hover"
            >
              {submitStatus === 'idle' && "SEND APPOINTMENT REQUEST"}
              {submitStatus === 'sending' && (
                <span className="flex items-center gap-1.5 font-mono tracking-widest lowercase">
                  sending <span className="animate-pulse">. . .</span>
                </span>
              )}
              {submitStatus === 'received' && (
                <span className="font-sans text-xs tracking-[0.2em] text-clinic-red">
                  RECEIVED. WE WILL CONTACT YOU WITHIN 24H.
                </span>
              )}
            </button>
          </div>

        </form>

      </div>
    </section>
  );
}
