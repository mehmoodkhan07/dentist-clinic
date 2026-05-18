'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, KeyRound, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate Nodemailer SMTP recovery link dispatch
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center py-12 px-6 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

      {/* Main card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-white/20 p-8 md:p-10 relative z-10 transition-all duration-300">
        
        {/* Title */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-base shadow-sm">
              MC
            </div>
            <span className="font-sans font-bold text-lg text-primary tracking-wide">
              MARSH CLINIC
            </span>
          </Link>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
            <KeyRound size={22} />
          </div>
          <h2 className="font-sans font-bold text-2xl text-text-primary">
            Recover Password
          </h2>
          <p className="font-sans text-xs text-text-secondary mt-1">
            Provide your patient email address, and we will dispatch a reset link
          </p>
        </div>

        {submitted ? (
          /* Success display */
          <div className="flex flex-col items-center text-center py-4">
            <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center text-success mb-4">
              <CheckCircle2 size={24} className="animate-bounce" />
            </div>
            <h3 className="font-sans font-bold text-sm text-text-primary">
              Recovery Link Sent!
            </h3>
            <p className="font-sans text-xs text-text-secondary mt-2 px-4 leading-relaxed">
              We have dispatched a secure recovery passkey to <span className="font-semibold text-text-primary">{email}</span>. Please check your inbox and spam folders.
            </p>
            <Link
              href="/login"
              className="mt-6 flex items-center gap-2 font-sans font-semibold text-xs text-primary hover:text-accent transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Login</span>
            </Link>
          </div>
        ) : (
          /* Recovery form */
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="font-sans text-xs font-semibold text-text-primary px-1">
                Registered Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="patient@marshclinic.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-light-gray-bg border border-card-border rounded-full py-3.5 pl-11 pr-5 text-sm text-text-primary outline-none focus:border-primary transition-colors"
                />
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-sm rounded-full py-3.5 flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 mt-2 cursor-pointer disabled:bg-primary/50"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span>Dispatch Recovery Link</span>
              )}
            </button>

            {/* Back link */}
            <div className="text-center mt-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 font-sans font-semibold text-xs text-text-secondary hover:text-primary transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Return to Sign In</span>
              </Link>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
