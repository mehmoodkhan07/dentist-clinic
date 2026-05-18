'use client';

import { useState, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await signIn('credentials', {
        email: email.toLowerCase().trim(),
        password,
        redirect: false,
      });

      if (res?.error) {
        setError(res.error || 'Invalid credentials');
      } else {
        router.refresh();
        router.push(callbackUrl);
      }
    } catch (err: any) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn('google', { callbackUrl });
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center py-12 px-6 relative overflow-hidden">
      {/* Decorative light blobs */}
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
          <h2 className="font-sans font-bold text-2xl text-text-primary">
            Welcome Back
          </h2>
          <p className="font-sans text-xs text-text-secondary mt-1">
            Access your patient records, appointments, and prescriptions
          </p>
        </div>

        {/* Error notification */}
        {error && (
          <div className="mb-6 p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-start gap-2.5 text-xs text-danger">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email input */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans text-xs font-semibold text-text-primary px-1">
              Email Address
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

          {/* Password input */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center px-1">
              <label className="font-sans text-xs font-semibold text-text-primary">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="font-sans text-[11px] font-semibold text-primary hover:text-accent transition-colors"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-light-gray-bg border border-card-border rounded-full py-3.5 pl-11 pr-5 text-sm text-text-primary outline-none focus:border-primary transition-colors"
              />
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
            </div>
          </div>

          {/* Keep me logged in checkbox */}
          <div className="flex items-center gap-2 px-1">
            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 text-primary border-card-border rounded focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
            <label htmlFor="remember" className="font-sans text-xs text-text-secondary select-none cursor-pointer">
              Remember my session details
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
                <LogIn size={16} />
                <span>Sign In Securely</span>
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
            OR SIGN IN WITH
          </span>
        </div>

        {/* Google sign-in */}
        <button
          onClick={handleGoogleSignIn}
          className="w-full bg-white border border-card-border hover:bg-light-gray-bg rounded-full py-3.5 flex items-center justify-center gap-3 font-sans font-semibold text-xs text-text-primary transition-colors cursor-pointer select-none"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.13-5.136 4.13-3.055 0-5.5-2.445-5.5-5.5s2.445-5.5 5.5-5.5c1.37 0 2.628.5 3.603 1.33l3.057-3.057C18.823 2.068 15.719 1 12.24 1 5.48 1 0 6.48 0 13.24s5.48 12.24 12.24 12.24c6.88 0 12.24-5.48 12.24-12.24 0-.825-.09-1.635-.255-2.415H12.24z"
            />
          </svg>
          <span>Continue with Google Account</span>
        </button>

        {/* Register link */}
        <div className="text-center mt-8 text-xs font-sans text-text-secondary">
          Don&apos;t have a patient account?{' '}
          <Link
            href="/register"
            className="font-semibold text-primary hover:text-accent transition-colors"
          >
            Register Here
          </Link>
        </div>

      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-hero-gradient flex items-center justify-center py-20 text-white font-sans text-xs">
        Loading authentication gateway...
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
