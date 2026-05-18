'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  User as UserIcon, Calendar, ClipboardList, Settings, 
  LogOut, ShieldAlert, Award, Clock, FilePlus, HeartPulse, 
  MapPin, Phone, CheckCircle, HelpCircle, Save 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageUpload from '@/components/ui/ImageUpload';

interface AppointmentType {
  _id: string;
  appointmentId: string;
  doctor: {
    name: string;
    specialty: string;
    avatar: string;
  };
  service: {
    name: string;
  };
  appointmentDate: string;
  appointmentTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  fee: number;
}

export default function PatientDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Active tab state
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'records' | 'settings'>('overview');
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (tabParam && ['overview', 'appointments', 'records', 'settings'].includes(tabParam)) {
        setActiveTab(tabParam as any);
      }
    }
  }, []);

  // Data states
  const [appointments, setAppointments] = useState<AppointmentType[]>([]);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Cancellation states
  const [cancelModalId, setCancelModalId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  
  // Settings form states
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formGender, setFormGender] = useState('male');
  const [formDob, setFormDob] = useState('');
  const [formBloodGroup, setFormBloodGroup] = useState('');
  const [formHistory, setFormHistory] = useState('');
  const [formStreet, setFormStreet] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formState, setFormState] = useState('');
  const [formCountry, setFormCountry] = useState('');
  const [formAvatar, setFormAvatar] = useState('');
  
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  const loadDashboardData = async () => {
    try {
      const [apptsRes, meRes] = await Promise.all([
        fetch('/api/appointments'),
        fetch('/api/users/me'),
      ]);

      if (apptsRes.ok && meRes.ok) {
        const apptsData = await apptsRes.json();
        const meData = await meRes.json();

        setAppointments(apptsData.appointments || []);
        setProfile(meData.user || null);

        // Prepopulate form fields
        if (meData.user) {
          setFormName(meData.user.name || '');
          setFormPhone(meData.user.phone || '');
          setFormGender(meData.user.gender || 'male');
          setFormDob(meData.user.dateOfBirth ? new Date(meData.user.dateOfBirth).toISOString().split('T')[0] : '');
          setFormBloodGroup(meData.user.bloodGroup || '');
          setFormHistory(meData.user.medicalHistory ? meData.user.medicalHistory.join(', ') : '');
          setFormStreet(meData.user.address?.street || '');
          setFormCity(meData.user.address?.city || '');
          setFormState(meData.user.address?.state || '');
          setFormCountry(meData.user.address?.country || '');
          setFormAvatar(meData.user.avatar || '');
        }
      }
    } catch (err) {
      console.error('Error loading patient dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === 'authenticated') {
      loadDashboardData();
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status]);

  const handleCancelSubmit = async () => {
    if (!cancelModalId) return;

    try {
      const res = await fetch(`/api/appointments/${cancelModalId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cancelReason }),
      });

      if (res.ok) {
        setCancelModalId(null);
        setCancelReason('');
        loadDashboardData(); // Refresh list
      }
    } catch (err) {
      console.error('Cancellation error:', err);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveLoading(true);
    setSaveSuccess(false);
    setSaveError('');

    try {
      const res = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formName,
          phone: formPhone,
          gender: formGender,
          dateOfBirth: formDob,
          bloodGroup: formBloodGroup,
          medicalHistory: formHistory ? formHistory.split(',').map((s) => s.trim()).filter(Boolean) : [],
          avatar: formAvatar,
          address: {
            street: formStreet,
            city: formCity,
            state: formState,
            country: formCountry,
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setSaveError(data.error || 'Failed to update profile');
      } else {
        setSaveSuccess(true);
        loadDashboardData(); // Refresh database status
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      setSaveError('An unexpected error occurred during profile save.');
    } finally {
      setSaveLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-light-gray-bg flex items-center justify-center py-20 select-none">
        <div className="flex flex-col items-center">
          <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-text-secondary mt-3">Syncing patient profiles...</span>
        </div>
      </div>
    );
  }

  // Stats calculation
  const upcoming = appointments.filter((a) => a.status === 'confirmed' || a.status === 'pending');
  const completed = appointments.filter((a) => a.status === 'completed');
  const cancelled = appointments.filter((a) => a.status === 'cancelled');

  return (
    <div className="min-h-screen bg-light-gray-bg py-12 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Segment: Navigation Sidebar */}
        <div className="lg:col-span-3 flex flex-col gap-3.5 bg-white border border-card-border rounded-3xl p-6 shadow-sm self-start select-none">
          {/* Patient Card Summary */}
          <div className="flex items-center gap-3.5 pb-5 border-b border-card-border mb-3 text-left">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-card-border shrink-0 bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
              {profile?.avatar
                ? <img src={profile.avatar} alt="avatar" className="w-full h-full object-cover" />
                : (profile?.name?.charAt(0) || 'P')
              }
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-sm text-text-primary line-clamp-1">{profile?.name}</span>
              <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest mt-0.5">Clinical Patient</span>
            </div>
          </div>

          {[
            { id: 'overview', label: 'Overview', icon: <HeartPulse size={16} /> },
            { id: 'appointments', label: 'My Appointments', icon: <Calendar size={16} /> },
            { id: 'records', label: 'Medical Card', icon: <ClipboardList size={16} /> },
            { id: 'settings', label: 'Profile Settings', icon: <Settings size={16} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans font-semibold text-xs transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-transparent text-text-secondary hover:text-primary hover:bg-light-gray-bg'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}

          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans font-semibold text-xs text-danger hover:bg-danger/5 transition-all duration-200 cursor-pointer border-t border-card-border mt-3 pt-4 text-left"
          >
            <LogOut size={16} />
            <span>Sign Out Session</span>
          </button>
        </div>

        {/* Right Segment: Dynamic Content Panel */}
        <div className="lg:col-span-9 flex flex-col gap-6 text-left">
          
          {/* TAB 1: OVERVIEW INDEX */}
          {activeTab === 'overview' && (
            <>
              {/* Welcome Banner */}
              <div className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm select-none">
                <div className="flex flex-col text-left">
                  <h2 className="font-sans font-bold text-2xl text-text-primary">
                    Hello, {profile?.name}!
                  </h2>
                  <p className="font-sans text-xs text-text-secondary mt-1">
                    Welcome to your patient care deck. You have <span className="font-semibold text-primary">{upcoming.length} pending appointments</span>.
                  </p>
                </div>
                <Link
                  href="/appointment"
                  className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3 px-6 shadow-md transition-all shrink-0 cursor-pointer"
                >
                  Book New Visit
                </Link>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 select-none">
                {[
                  { label: 'Upcoming Visits', val: upcoming.length, color: 'text-primary' },
                  { label: 'Completed Visits', val: completed.length, color: 'text-success' },
                  { label: 'Cancelled Visits', val: cancelled.length, color: 'text-danger' },
                  { label: 'Total Consults', val: appointments.length, color: 'text-text-primary' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white border border-card-border rounded-2xl p-5 flex flex-col">
                    <span className="font-sans font-bold text-xs text-text-secondary leading-none">{stat.label}</span>
                    <span className={`font-mono font-bold text-3xl mt-3 ${stat.color} leading-none`}>{stat.val}</span>
                  </div>
                ))}
              </div>

              {/* Appointments List Segment */}
              <div className="bg-white border border-card-border rounded-3xl p-6 shadow-sm">
                <h3 className="font-sans font-bold text-base text-text-primary mb-6">
                  Recent Appointments Agenda
                </h3>
                
                {upcoming.length === 0 ? (
                  <div className="py-10 text-center select-none">
                    <Calendar size={36} className="text-card-border mx-auto mb-3" />
                    <p className="font-sans text-xs text-text-secondary">No upcoming sessions found. Schedule a clinic visit above.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {upcoming.slice(0, 3).map((appt) => (
                      <div
                        key={appt._id}
                        className="bg-light-gray-bg border border-card-border rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden border border-card-border shrink-0 bg-white">
                            <img src={appt.doctor.avatar} alt="doctor" className="w-full h-full object-cover object-top" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-sans font-bold text-xs text-text-primary">{appt.doctor.name}</span>
                            <span className="text-[9px] font-semibold text-text-secondary mt-0.5">{appt.service?.name}</span>
                          </div>
                        </div>

                        <div className="flex flex-col sm:items-end text-left sm:text-right font-sans text-xs select-none">
                          <span className="font-semibold text-text-primary">{new Date(appt.appointmentDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          <span className="text-[10px] text-text-secondary mt-0.5">{appt.appointmentTime}</span>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                            appt.status === 'confirmed' ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning'
                          }`}>
                            {appt.status}
                          </span>
                          
                          {appt.status !== 'cancelled' && (
                            <button
                              onClick={() => setCancelModalId(appt._id)}
                              className="text-[10px] font-bold text-danger hover:underline cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* TAB 2: ALL APPOINTMENTS INDEX */}
          {activeTab === 'appointments' && (
            <div className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-sans font-bold text-base text-text-primary mb-6">
                All Appointment Logs
              </h3>

              {appointments.length === 0 ? (
                <div className="py-16 text-center select-none">
                  <Calendar size={40} className="text-card-border mx-auto mb-3" />
                  <p className="font-sans text-xs text-text-secondary">Your clinical agenda is currently empty.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {appointments.map((appt) => (
                    <div
                      key={appt._id}
                      className="bg-light-gray-bg border border-card-border rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-card-border shrink-0 bg-white">
                          <img src={appt.doctor.avatar} alt="doctor" className="w-full h-full object-cover object-top" />
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="font-sans font-bold text-xs text-text-primary">{appt.doctor.name}</span>
                          <span className="text-[9px] font-bold text-primary uppercase mt-0.5">{appt.doctor.specialty}</span>
                          <span className="text-[10px] font-semibold text-text-secondary mt-1">{appt.service?.name}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end text-left sm:text-right font-sans text-xs select-none">
                        <span className="font-semibold text-text-primary">{new Date(appt.appointmentDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        <span className="text-[10px] text-text-secondary mt-0.5">{appt.appointmentTime}</span>
                        <span className="font-bold text-primary mt-1">PKR {appt.fee}</span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                          appt.status === 'confirmed'
                            ? 'bg-success/15 text-success'
                            : appt.status === 'cancelled'
                            ? 'bg-danger/15 text-danger'
                            : appt.status === 'completed'
                            ? 'bg-primary/15 text-primary'
                            : 'bg-warning/15 text-warning'
                        }`}>
                          {appt.status}
                        </span>
                        
                        {(appt.status === 'pending' || appt.status === 'confirmed') && (
                          <button
                            onClick={() => setCancelModalId(appt._id)}
                            className="text-[10px] font-bold text-danger hover:underline cursor-pointer"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: MEDICAL CARD / CLINICAL FILE */}
          {activeTab === 'records' && (
            <div className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 pb-4 border-b border-card-border mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <ClipboardList size={20} />
                </div>
                <h3 className="font-sans font-bold text-base text-text-primary">
                  Electronic Medical Card (EMR)
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 select-none">
                <div className="bg-light-gray-bg border border-card-border rounded-2xl p-4 flex flex-col text-left">
                  <span className="font-sans text-[10px] font-semibold text-text-secondary uppercase">Blood Group</span>
                  <span className="font-sans font-bold text-lg text-primary mt-2">{profile?.bloodGroup || 'Not Specified'}</span>
                </div>
                <div className="bg-light-gray-bg border border-card-border rounded-2xl p-4 flex flex-col text-left">
                  <span className="font-sans text-[10px] font-semibold text-text-secondary uppercase">Registered On</span>
                  <span className="font-sans font-bold text-sm text-text-primary mt-2.5">
                    {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'May 18, 2026'}
                  </span>
                </div>
                <div className="bg-light-gray-bg border border-card-border rounded-2xl p-4 flex flex-col text-left">
                  <span className="font-sans text-[10px] font-semibold text-text-secondary uppercase">Profile Verification</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-success mt-3">
                    <CheckCircle size={12} /> Verified Patient
                  </span>
                </div>
              </div>

              {/* Medical History lists */}
              <div className="text-left flex flex-col gap-4 font-sans select-none">
                <h4 className="font-bold text-xs text-text-primary uppercase tracking-widest border-b border-card-border/60 pb-2">Medical History & Allergies</h4>
                {profile?.medicalHistory && profile.medicalHistory.length > 0 ? (
                  <ul className="list-disc list-inside text-xs text-text-secondary flex flex-col gap-2">
                    {profile.medicalHistory.map((item: string, index: number) => (
                      <li key={index} className="capitalize">{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-text-secondary italic">No persistent clinical allergies or medical histories registered.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: PROFILE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-sans font-bold text-base text-text-primary mb-6">
                Update Patient Profile
              </h3>

              {/* Success/Error Banners */}
              {saveSuccess && (
                <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-xl flex items-center gap-2.5 text-xs text-success font-semibold select-none">
                  <CheckCircle size={16} />
                  <span>Profile updated successfully!</span>
                </div>
              )}
              {saveError && (
                <div className="mb-6 p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-center gap-2.5 text-xs text-danger select-none">
                  <ShieldAlert size={16} />
                  <span>{saveError}</span>
                </div>
              )}

              <form onSubmit={handleProfileSave} className="flex flex-col gap-5">
                
                {/* Profile Photo Upload */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-xs font-semibold text-text-primary">Profile Photo</label>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-card-border shrink-0 bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                      {formAvatar
                        ? <img src={formAvatar} alt="avatar" className="w-full h-full object-cover" />
                        : (profile?.name?.charAt(0) || 'P')
                      }
                    </div>
                    <div className="flex-1">
                      <ImageUpload
                        value={formAvatar}
                        onChange={setFormAvatar}
                      />
                    </div>
                  </div>
                </div>

                {/* Two Column details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Phone Number</label>
                    <input
                      type="tel"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Gender</label>
                    <select
                      value={formGender}
                      onChange={(e) => setFormGender(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Date of Birth</label>
                    <input
                      type="date"
                      value={formDob}
                      onChange={(e) => setFormDob(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Blood Group</label>
                    <input
                      type="text"
                      placeholder="e.g. A+, O-"
                      value={formBloodGroup}
                      onChange={(e) => setFormBloodGroup(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Medical History */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-text-primary">Medical History (comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Asthma, Penicillin Allergy, Diabetes"
                    value={formHistory}
                    onChange={(e) => setFormHistory(e.target.value)}
                    className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                  />
                </div>

                {/* Address Group */}
                <h4 className="font-bold text-xs text-text-primary uppercase tracking-widest border-b border-card-border/60 pb-2 mt-2 select-none">Address Coordinates</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Street Address</label>
                    <input
                      type="text"
                      value={formStreet}
                      onChange={(e) => setFormStreet(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">City</label>
                    <input
                      type="text"
                      value={formCity}
                      onChange={(e) => setFormCity(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">State / Province</label>
                    <input
                      type="text"
                      value={formState}
                      onChange={(e) => setFormState(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Submit save button */}
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3.5 px-8 flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 self-start mt-3 cursor-pointer disabled:bg-primary/50 select-none"
                >
                  {saveLoading ? (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save size={14} />
                      <span>Save Profile Settings</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          )}

        </div>

      </div>

      {/* Cancellation Modal Overlay */}
      <AnimatePresence>
        {cancelModalId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-text-primary/40 backdrop-blur-sm z-50 flex items-center justify-center py-12 px-6"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl relative text-left"
            >
              <h3 className="font-sans font-bold text-lg text-text-primary mb-3">
                Cancel Appointment?
              </h3>
              <p className="font-sans text-xs text-text-secondary leading-relaxed mb-6">
                Are you sure you want to cancel this appointment slot? Please provide a brief cancellation reason for our clinical specialists.
              </p>

              <textarea
                rows={3}
                placeholder="e.g. Schedule conflict, feeling better..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full bg-light-gray-bg border border-card-border rounded-xl py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors resize-none mb-6"
              />

              <div className="flex items-center justify-end gap-3 font-sans font-semibold text-xs select-none">
                <button
                  onClick={() => {
                    setCancelModalId(null);
                    setCancelReason('');
                  }}
                  className="px-5 py-2.5 border border-card-border rounded-full hover:bg-light-gray-bg transition-colors cursor-pointer text-text-secondary"
                >
                  Keep Slot
                </button>
                <button
                  onClick={handleCancelSubmit}
                  disabled={!cancelReason.trim()}
                  className="px-5 py-2.5 bg-danger hover:bg-danger/95 text-white rounded-full transition-colors cursor-pointer disabled:bg-danger/50"
                >
                  Cancel Appointment
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
