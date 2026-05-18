'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { User, Mail, Lock, Phone, Calendar, UserPlus, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('male');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [terms, setTerms] = useState(false);
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!terms) {
      setError('Please agree to the Terms & Conditions');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email: email.toLowerCase().trim(),
          phone,
          gender,
          dateOfBirth,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Registration failed');
        setLoading(false);
      } else {
        // Auto-sign in on registration success
        const loginRes = await signIn('credentials', {
          email: email.toLowerCase().trim(),
          password,
          redirect: false,
        });

        if (loginRes?.error) {
          router.push('/login?message=registered');
        } else {
          router.refresh();
          router.push('/dashboard');
        }
      }
    } catch (err: any) {
      setError('An unexpected error occurred. Please try again.');
      setLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    signIn('google', { callbackUrl: '/dashboard' });
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center py-16 px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

      {/* Register card */}
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-white/20 p-8 md:p-10 relative z-10 my-8">
        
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
          <h2 className="font-sans font-bold text-2xl text-text-primary">
            Create Patient Account
          </h2>
          <p className="font-sans text-xs text-text-secondary mt-1">
            Register to schedule appointments and connect with dental specialists
          </p>
        </div>

        {/* Error notification */}
        {error && (
          <div className="mb-6 p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-start gap-2.5 text-xs text-danger animate-pulse">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Register form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Two-column layout on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="flex flex-col gap-1">
              <label className="font-sans text-xs font-semibold text-text-primary px-1">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-light-gray-bg border border-card-border rounded-full py-3 pl-11 pr-5 text-sm text-text-primary outline-none focus:border-primary transition-colors"
                />
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
              </div>
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-1">
              <label className="font-sans text-xs font-semibold text-text-primary px-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-light-gray-bg border border-card-border rounded-full py-3 pl-11 pr-5 text-sm text-text-primary outline-none focus:border-primary transition-colors"
                />
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone Number */}
            <div className="flex flex-col gap-1">
              <label className="font-sans text-xs font-semibold text-text-primary px-1">
                Phone Number
              </label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  placeholder="+92 333 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-light-gray-bg border border-card-border rounded-full py-3 pl-11 pr-5 text-sm text-text-primary outline-none focus:border-primary transition-colors"
                />
                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
              </div>
            </div>

            {/* Date of Birth */}
            <div className="flex flex-col gap-1">
              <label className="font-sans text-xs font-semibold text-text-primary px-1">
                Date of Birth
              </label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="w-full bg-light-gray-bg border border-card-border rounded-full py-3 pl-11 pr-5 text-sm text-text-primary outline-none focus:border-primary transition-colors"
                />
                <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
              </div>
            </div>
          </div>

          {/* Gender selection */}
          <div className="flex flex-col gap-1">
            <label className="font-sans text-xs font-semibold text-text-primary px-1">
              Gender
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['male', 'female', 'other'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setGender(opt)}
                  className={`py-3 rounded-full border text-xs font-semibold capitalize transition-all duration-300 cursor-pointer ${
                    gender === opt
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-light-gray-bg border-card-border text-text-secondary hover:bg-card-border/10'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Password */}
            <div className="flex flex-col gap-1">
              <label className="font-sans text-xs font-semibold text-text-primary px-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-light-gray-bg border border-card-border rounded-full py-3 pl-11 pr-5 text-sm text-text-primary outline-none focus:border-primary transition-colors"
                />
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1">
              <label className="font-sans text-xs font-semibold text-text-primary px-1">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-light-gray-bg border border-card-border rounded-full py-3 pl-11 pr-5 text-sm text-text-primary outline-none focus:border-primary transition-colors"
                />
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
              </div>
            </div>
          </div>

          {/* Terms checkbox */}
          <div className="flex items-start gap-2.5 px-1 py-1">
            <input
              type="checkbox"
              id="terms"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              className="w-4 h-4 text-primary border-card-border rounded mt-0.5 focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
            <label htmlFor="terms" className="font-sans text-[11px] text-text-secondary select-none cursor-pointer leading-relaxed">
              I agree to the{' '}
              <a href="#terms" className="text-primary font-semibold hover:underline">
                Terms of Use
              </a>{' '}
              and{' '}
              <a href="#privacy" className="text-primary font-semibold hover:underline">
                Privacy Policy
              </a>
            </label>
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
              <>
                <UserPlus size={16} />
                <span>Register Patient Profile</span>
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-card-border" />
          </div>
          <span className="relative bg-white px-4 text-xs font-medium text-text-secondary">
            OR REGISTER WITH
          </span>
        </div>

        {/* Google sign-in */}
        <button
          onClick={handleGoogleRegister}
          className="w-full bg-white border border-card-border hover:bg-light-gray-bg rounded-full py-3.5 flex items-center justify-center gap-3 font-sans font-semibold text-xs text-text-primary transition-colors cursor-pointer select-none"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.13-5.136 4.13-3.055 0-5.5-2.445-5.5-5.5s2.445-5.5 5.5-5.5c1.37 0 2.628.5 3.603 1.33l3.057-3.057C18.823 2.068 15.719 1 12.24 1 5.48 1 0 6.48 0 13.24s5.48 12.24 12.24 12.24c6.88 0 12.24-5.48 12.24-12.24 0-.825-.09-1.635-.255-2.415H12.24z"
            />
          </svg>
          <span>Register with Google Account</span>
        </button>

        {/* Login link */}
        <div className="text-center mt-8 text-xs font-sans text-text-secondary">
          Already have a patient profile?{' '}
          <Link
            href="/login"
            className="font-semibold text-primary hover:text-accent transition-colors"
          >
            Login Here
          </Link>
        </div>

      </div>
    </div>
  );
}
