'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  LayoutDashboard, User, Sparkles, Calendar, LogOut, 
  Trash2, Plus, Check, X, ShieldAlert, Award, 
  Clock, DollarSign, Users, Eye, Edit, MessageSquare, BookOpen
} from 'lucide-react';
import AnalyticsCharts from '@/components/admin/AnalyticsCharts';
import ImageUpload from '@/components/ui/ImageUpload';

interface AppointmentType {
  _id: string;
  appointmentId: string;
  doctor: { name: string; specialty: string };
  service: { name: string };
  patient: { name: string; email: string; phone: string };
  appointmentDate: string;
  appointmentTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  fee: number;
}

interface DoctorType {
  _id: string;
  name: string;
  specialty: string;
  consultationFee: number;
}

interface ServiceType {
  _id: string;
  name: string;
  shortDescription: string;
  price: { from: number; to: number };
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Sidebar controls
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'doctors' | 'services'>('overview');

  // Database states
  const [appointments, setAppointments] = useState<AppointmentType[]>([]);
  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [services, setServices] = useState<ServiceType[]>([]);
  const [loading, setLoading] = useState(true);

  // CRUD Form states (Doctors)
  const [docName, setDocName] = useState('');
  const [docSpecialty, setDocSpecialty] = useState('Dentist');
  const [docFee, setDocFee] = useState(1500);
  const [docAvatar, setDocAvatar] = useState('');
  const [docCoverImage, setDocCoverImage] = useState('');
  const [docLoading, setDocLoading] = useState(false);

  // CRUD Form states (Services)
  const [servName, setServName] = useState('');
  const [servDesc, setServDesc] = useState('');
  const [servPriceFrom, setServPriceFrom] = useState(1000);
  const [servPriceTo, setServPriceTo] = useState(3000);
  const [servImage, setServImage] = useState('');
  const [servLoading, setServLoading] = useState(false);

  // Live Database Inline Editor States
  const [editingDoctor, setEditingDoctor] = useState<DoctorType | null>(null);
  const [editDocName, setEditDocName] = useState('');
  const [editDocSpecialty, setEditDocSpecialty] = useState('Dentist');
  const [editDocFee, setEditDocFee] = useState(1500);
  const [editDocAvatar, setEditDocAvatar] = useState('');
  const [editDocCoverImage, setEditDocCoverImage] = useState('');

  const [editingService, setEditingService] = useState<ServiceType | null>(null);
  const [editServName, setEditServName] = useState('');
  const [editServDesc, setEditServDesc] = useState('');
  const [editServPriceFrom, setEditServPriceFrom] = useState(1000);
  const [editServPriceTo, setEditServPriceTo] = useState(3000);
  const [editServImage, setEditServImage] = useState('');

  const startEditDoctor = (doc: DoctorType) => {
    setEditingDoctor(doc);
    setEditDocName(doc.name);
    setEditDocSpecialty(doc.specialty);
    setEditDocFee(doc.consultationFee);
    setEditDocAvatar((doc as any).avatar || '');
    setEditDocCoverImage((doc as any).coverImage || '');
  };

  const startEditService = (serv: ServiceType) => {
    setEditingService(serv);
    setEditServName(serv.name);
    setEditServDesc(serv.shortDescription);
    setEditServPriceFrom(serv.price?.from || 1000);
    setEditServPriceTo(serv.price?.to || 3000);
    setEditServImage((serv as any).image || '');
  };

  const handleEditDoctorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDoctor || !editDocName) return;

    try {
      const res = await fetch(`/api/admin/doctors/${editingDoctor._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editDocName,
          specialty: editDocSpecialty,
          consultationFee: editDocFee,
          ...(editDocAvatar && { avatar: editDocAvatar }),
          ...(editDocCoverImage && { coverImage: editDocCoverImage }),
        }),
      });

      if (res.ok) {
        setEditingDoctor(null);
        loadAdminData();
      }
    } catch (err) {
      console.error('Error updating doctor:', err);
    }
  };

  const handleEditServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editServName) return;

    try {
      const res = await fetch(`/api/admin/services/${editingService._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editServName,
          shortDescription: editServDesc,
          price: { from: editServPriceFrom, to: editServPriceTo },
          ...(editServImage && { image: editServImage }),
        }),
      });

      if (res.ok) {
        setEditingService(null);
        loadAdminData();
      }
    } catch (err) {
      console.error('Error updating service:', err);
    }
  };

  const loadAdminData = async () => {
    try {
      const [apptsRes, docsRes, servsRes] = await Promise.all([
        fetch('/api/appointments'),
        fetch('/api/doctors'),
        fetch('/api/services'),
      ]);

      if (apptsRes.ok && docsRes.ok && servsRes.ok) {
        const apptsData = await apptsRes.json();
        const docsData = await docsRes.json();
        const servsData = await servsRes.json();

        setAppointments(apptsData.appointments || []);
        setDoctors(docsData.doctors || []);
        setServices(servsData.services || []);
      }
    } catch (err) {
      console.error('Error loading administrative data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === 'authenticated') {
      if ((session.user as any).role !== 'admin') {
        router.push('/dashboard');
      } else {
        loadAdminData();
      }
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status]);

  // Appointment Verification control
  const handleVerifyAppointment = async (id: string) => {
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'confirmed' }),
      });
      if (res.ok) loadAdminData();
    } catch (err) {
      console.error('Verification error:', err);
    }
  };

  // Appointment Cancellation control
  const handleCancelAppointment = async (id: string) => {
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'cancelled', cancelReason: 'Cancelled by Administrator' }),
      });
      if (res.ok) loadAdminData();
    } catch (err) {
      console.error('Cancellation error:', err);
    }
  };

  // Appointment Delete control
  const handleDeleteAppointment = async (id: string) => {
    if (!confirm('Are you sure you want to delete this appointment from the log?')) return;
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) loadAdminData();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  // Doctors Creation control
  const handleAddDoctorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName) return;
    setDocLoading(true);

    try {
      const res = await fetch('/api/admin/doctors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: docName,
          specialty: docSpecialty,
          consultationFee: docFee,
          ...(docAvatar && { avatar: docAvatar }),
          ...(docCoverImage && { coverImage: docCoverImage }),
        }),
      });

      if (res.ok) {
        setDocName('');
        setDocFee(1500);
        setDocAvatar('');
        setDocCoverImage('');
        loadAdminData();
      }
    } catch (err) {
      console.error('Add doctor error:', err);
    } finally {
      setDocLoading(false);
    }
  };

  // Doctor Delete control
  const handleDeleteDoctor = async (id: string) => {
    if (!confirm('Are you sure you want to remove this doctor?')) return;
    try {
      const res = await fetch(`/api/admin/doctors/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) loadAdminData();
    } catch (err) {
      console.error('Delete doctor error:', err);
    }
  };

  // Services Creation control
  const handleAddServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!servName) return;
    setServLoading(true);

    try {
      const res = await fetch('/api/admin/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: servName,
          shortDescription: servDesc,
          price: { from: servPriceFrom, to: servPriceTo },
          ...(servImage && { image: servImage }),
        }),
      });

      if (res.ok) {
        setServName('');
        setServDesc('');
        setServPriceFrom(1000);
        setServPriceTo(3000);
        setServImage('');
        loadAdminData();
      }
    } catch (err) {
      console.error('Add service error:', err);
    } finally {
      setServLoading(false);
    }
  };

  // Service Delete control
  const handleDeleteService = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service treatment package?')) return;
    try {
      const res = await fetch(`/api/admin/services/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) loadAdminData();
    } catch (err) {
      console.error('Delete service error:', err);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-light-gray-bg flex items-center justify-center py-20 select-none">
        <div className="flex flex-col items-center">
          <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-text-secondary mt-3">Booting administration panel...</span>
        </div>
      </div>
    );
  }

  // Stats calculation
  const totalRevenue = appointments
    .filter((a) => a.status === 'completed' || a.status === 'confirmed')
    .reduce((acc, curr) => acc + curr.fee, 0);

  return (
    <div className="min-h-screen bg-light-gray-bg py-12 px-6 md:px-12 relative z-10 text-left font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Admin Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-card-border pb-6 select-none">
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.25em]">Doccure Administration Room</span>
            <h1 className="font-serif text-2xl md:text-3xl text-text-primary mt-1">Clinic Management Dashboard</h1>
          </div>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-white border border-card-border hover:border-primary text-text-primary hover:text-primary rounded-full px-5 py-2.5 text-xs font-semibold hover:shadow-sm transition-all duration-300 self-start sm:self-center"
          >
            <Eye size={14} />
            <span>View Public Website</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Segment: Sidebar Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-3.5 bg-white border border-card-border rounded-3xl p-6 shadow-sm self-start select-none">
            <div className="flex items-center gap-3.5 pb-5 border-b border-card-border mb-3">
            <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <LayoutDashboard size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-sm text-text-primary line-clamp-1">{session?.user?.name}</span>
              <span className="text-[10px] font-semibold text-danger uppercase tracking-widest mt-0.5">Clinic Admin</span>
            </div>
          </div>

          {[
            { id: 'overview', label: 'Admin Desk', icon: <LayoutDashboard size={16} />, isLink: false },
            { id: 'appointments', label: 'Appointments Log', icon: <Calendar size={16} />, isLink: false },
            { id: 'doctors', label: 'Doctors database', icon: <User size={16} />, isLink: false },
            { id: 'services', label: 'Treatments list', icon: <Sparkles size={16} />, isLink: false },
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

          <div className="border-t border-card-border my-2 pt-2 flex flex-col gap-1 text-[10px] font-sans font-bold text-text-secondary/50 uppercase select-none px-4">
            AI Assistant Center
          </div>

          {[
            { id: 'live-chat', label: 'Live Chat Handoff', icon: <MessageSquare size={16} />, href: '/admin/live-chat' },
            { id: 'ai-insights', label: 'AI Insights Suite', icon: <Sparkles size={16} />, href: '/admin/ai-insights' },
            { id: 'ai-knowledge', label: 'AI Knowledge Base', icon: <BookOpen size={16} />, href: '/admin/ai-knowledge' },
          ].map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans font-semibold text-xs bg-transparent text-text-secondary hover:text-primary hover:bg-light-gray-bg transition-all duration-200"
            >
              {tab.icon}
              <span>{tab.label}</span>
            </Link>
          ))}

          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans font-semibold text-xs text-danger hover:bg-danger/5 transition-all duration-200 cursor-pointer border-t border-card-border mt-3 pt-4 text-left"
          >
            <LogOut size={16} />
            <span>Sign Out Session</span>
          </button>
        </div>

        {/* Right Segment: Content Manager */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          
          {/* TAB 1: OVERVIEW & GRAPHICS ANALYTICS */}
          {activeTab === 'overview' && (
            <>
              {/* Summary Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 select-none">
                {[
                  { label: 'Total Consults', val: appointments.length, icon: <Calendar size={20} />, color: 'text-primary' },
                  { label: 'Specialists count', val: doctors.length, icon: <Users size={20} />, color: 'text-success' },
                  { label: 'Dental treatments', val: services.length, icon: <Sparkles size={20} />, color: 'text-warning' },
                  { label: 'Accumulated Rev', val: `PKR ${totalRevenue}`, icon: <DollarSign size={20} />, color: 'text-text-primary' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white border border-card-border rounded-2xl p-5 flex flex-col text-left">
                    <div className="flex items-center justify-between text-text-secondary">
                      <span className="font-sans text-[10px] font-semibold uppercase">{stat.label}</span>
                      {stat.icon}
                    </div>
                    <span className={`font-mono font-bold text-lg sm:text-2xl mt-4 leading-none ${stat.color}`}>
                      {stat.val}
                    </span>
                  </div>
                ))}
              </div>

              {/* Recharts Analytics blocks */}
              <AnalyticsCharts />

              {/* Recent appointments log table */}
              <div className="bg-white border border-card-border rounded-3xl p-6 shadow-sm overflow-hidden">
                <h4 className="font-sans font-bold text-base text-text-primary mb-6">
                  Recent Appointments Pending Review
                </h4>

                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left font-sans text-xs">
                    <thead>
                      <tr className="border-b border-card-border pb-3 text-text-secondary select-none">
                        <th className="py-2.5">ID</th>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Date/Time</th>
                        <th>Fee</th>
                        <th>Status</th>
                        <th className="text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-card-border/40">
                      {appointments.slice(0, 5).map((appt) => (
                        <tr key={appt._id} className="hover:bg-light-gray-bg/50">
                          <td className="py-3 font-mono font-bold text-[10px] text-text-secondary">{appt.appointmentId}</td>
                          <td>
                            <div className="flex flex-col">
                              <span className="font-semibold text-text-primary">{appt.patient?.name}</span>
                              <span className="text-[10px] text-text-secondary">{appt.patient?.email}</span>
                            </div>
                          </td>
                          <td>{appt.doctor?.name}</td>
                          <td>
                            <div className="flex flex-col">
                              <span>{new Date(appt.appointmentDate).toLocaleDateString()}</span>
                              <span className="text-[10px] text-text-secondary">{appt.appointmentTime}</span>
                            </div>
                          </td>
                          <td className="font-mono">PKR {appt.fee}</td>
                          <td>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                              appt.status === 'confirmed' ? 'bg-success/15 text-success' : appt.status === 'cancelled' ? 'bg-danger/15 text-danger' : 'bg-warning/15 text-warning'
                            }`}>
                              {appt.status}
                            </span>
                          </td>
                          <td className="text-right select-none">
                            <div className="flex items-center justify-end gap-2">
                              {appt.status === 'pending' && (
                                <button
                                  onClick={() => handleVerifyAppointment(appt._id)}
                                  className="p-1 bg-success/10 text-success hover:bg-success hover:text-white rounded transition-colors cursor-pointer"
                                  title="Approve"
                                >
                                  <Check size={12} />
                                </button>
                              )}
                              {appt.status !== 'cancelled' && (
                                <button
                                  onClick={() => handleCancelAppointment(appt._id)}
                                  className="p-1 bg-danger/10 text-danger hover:bg-danger hover:text-white rounded transition-colors cursor-pointer"
                                  title="Cancel"
                                >
                                  <X size={12} />
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteAppointment(appt._id)}
                                className="p-1 bg-text-secondary/10 text-text-secondary hover:bg-danger hover:text-white rounded transition-colors cursor-pointer"
                                title="Delete Log"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: APPOINTMENTS MANAGER TABLE */}
          {activeTab === 'appointments' && (
            <div className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-sans font-bold text-base text-text-primary mb-6">
                Appointments Log Manager
              </h3>

              <div className="overflow-x-auto w-full">
                <table className="w-full text-left font-sans text-xs">
                  <thead>
                    <tr className="border-b border-card-border pb-3 text-text-secondary select-none">
                      <th className="py-2.5">ID</th>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Date/Time</th>
                      <th>Fee</th>
                      <th>Status</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-card-border/40">
                    {appointments.map((appt) => (
                      <tr key={appt._id} className="hover:bg-light-gray-bg/50">
                        <td className="py-3.5 font-mono font-bold text-[10px] text-text-secondary">{appt.appointmentId}</td>
                        <td>
                          <div className="flex flex-col">
                            <span className="font-semibold text-text-primary">{appt.patient?.name}</span>
                            <span className="text-[10px] text-text-secondary">{appt.patient?.phone}</span>
                          </div>
                        </td>
                        <td>{appt.doctor?.name}</td>
                        <td>
                          <div className="flex flex-col">
                            <span>{new Date(appt.appointmentDate).toLocaleDateString()}</span>
                            <span className="text-[10px] text-text-secondary">{appt.appointmentTime}</span>
                          </div>
                        </td>
                        <td className="font-mono">PKR {appt.fee}</td>
                        <td>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                            appt.status === 'confirmed' ? 'bg-success/15 text-success' : appt.status === 'cancelled' ? 'bg-danger/15 text-danger' : 'bg-warning/15 text-warning'
                          }`}>
                            {appt.status}
                          </span>
                        </td>
                        <td className="text-right select-none">
                          <div className="flex items-center justify-end gap-2">
                            {appt.status === 'pending' && (
                              <button
                                onClick={() => handleVerifyAppointment(appt._id)}
                                className="p-1.5 bg-success/10 text-success hover:bg-success hover:text-white rounded transition-colors cursor-pointer"
                                title="Approve"
                              >
                                <Check size={12} />
                              </button>
                            )}
                            {appt.status !== 'cancelled' && (
                              <button
                                onClick={() => handleCancelAppointment(appt._id)}
                                className="p-1.5 bg-danger/10 text-danger hover:bg-danger hover:text-white rounded transition-colors cursor-pointer"
                                title="Cancel"
                              >
                                <X size={12} />
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteAppointment(appt._id)}
                              className="p-1.5 bg-text-secondary/10 text-text-secondary hover:bg-danger hover:text-white rounded transition-colors cursor-pointer"
                              title="Delete Log"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: DOCTORS MANAGER (CRUD) */}
          {activeTab === 'doctors' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full text-left">
              
              {/* Left Column: Form (5/12 width) */}
              <div className="lg:col-span-5 bg-white border border-card-border rounded-3xl p-6 shadow-sm self-start">
                <h4 className="font-sans font-bold text-sm text-text-primary mb-5 select-none">
                  Add Clinical Specialist
                </h4>

                <form onSubmit={handleAddDoctorSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    <ImageUpload
                      label="Avatar Photo"
                      value={docAvatar}
                      onChange={setDocAvatar}
                    />
                    <ImageUpload
                      label="Cover Image"
                      value={docCoverImage}
                      onChange={setDocCoverImage}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Doctor Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. Alexander H."
                      value={docName}
                      onChange={(e) => setDocName(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Clinical Specialty</label>
                    <select
                      value={docSpecialty}
                      onChange={(e) => setDocSpecialty(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    >
                      <option value="Dentist">Dentist</option>
                      <option value="Cosmetic Dentist">Cosmetic Dentist</option>
                      <option value="Orthodontist">Orthodontist</option>
                      <option value="Pedodontist">Pedodontist</option>
                      <option value="Cardiologist">Cardiologist</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Consultation Fee (PKR)</label>
                    <input
                      type="number"
                      required
                      value={docFee}
                      onChange={(e) => setDocFee(parseInt(e.target.value))}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={docLoading}
                    className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3.5 flex items-center justify-center gap-2 hover:shadow-md transition-all duration-300 mt-2 cursor-pointer disabled:bg-primary/50 select-none"
                  >
                    {docLoading ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Plus size={14} />
                        <span>Add Specialist</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Right Column: Database list (7/12 width) */}
              <div className="lg:col-span-7 bg-white border border-card-border rounded-3xl p-6 shadow-sm overflow-hidden">
                <h4 className="font-sans font-bold text-sm text-text-primary mb-5 select-none">
                  Specialists Directory
                </h4>

                <div className="flex flex-col gap-3">
                  {doctors.map((doc) => (
                    <div
                      key={doc._id}
                      className="bg-light-gray-bg border border-card-border rounded-2xl p-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex flex-col text-left">
                        <span className="font-sans font-bold text-xs text-text-primary">{doc.name}</span>
                        <span className="text-[9px] font-bold text-primary uppercase mt-0.5">{doc.specialty}</span>
                        <span className="text-[10px] text-text-secondary mt-1 font-mono">Fee: PKR {doc.consultationFee}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => startEditDoctor(doc)}
                          className="p-2 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-full transition-colors cursor-pointer"
                          title="Edit Doctor"
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => handleDeleteDoctor(doc._id)}
                          className="p-2 bg-danger/10 text-danger hover:bg-danger hover:text-white rounded-full transition-colors cursor-pointer"
                          title="Delete Doctor"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: SERVICES MANAGER (CRUD) */}
          {activeTab === 'services' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full text-left">
              
              {/* Left Column: Form (5/12 width) */}
              <div className="lg:col-span-5 bg-white border border-card-border rounded-3xl p-6 shadow-sm self-start">
                <h4 className="font-sans font-bold text-sm text-text-primary mb-5 select-none">
                  Add Clinical Treatment
                </h4>

                <form onSubmit={handleAddServiceSubmit} className="flex flex-col gap-4">
                  <ImageUpload
                    label="Treatment Image"
                    value={servImage}
                    onChange={setServImage}
                  />

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Treatment Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tooth Extraction"
                      value={servName}
                      onChange={(e) => setServName(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-semibold text-text-primary">Short Description</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Short 2 line overview of treatment..."
                      value={servDesc}
                      onChange={(e) => setServDesc(e.target.value)}
                      className="bg-light-gray-bg border border-card-border rounded-2xl py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-xs font-semibold text-text-primary">Price From</label>
                      <input
                        type="number"
                        required
                        value={servPriceFrom}
                        onChange={(e) => setServPriceFrom(parseInt(e.target.value))}
                        className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-xs font-semibold text-text-primary">Price To</label>
                      <input
                        type="number"
                        required
                        value={servPriceTo}
                        onChange={(e) => setServPriceTo(parseInt(e.target.value))}
                        className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={servLoading}
                    className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3.5 flex items-center justify-center gap-2 hover:shadow-md transition-all duration-300 mt-2 cursor-pointer disabled:bg-primary/50 select-none"
                  >
                    {servLoading ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Plus size={14} />
                        <span>Add Service</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Right Column: Database list (7/12 width) */}
              <div className="lg:col-span-7 bg-white border border-card-border rounded-3xl p-6 shadow-sm overflow-hidden">
                <h4 className="font-sans font-bold text-sm text-text-primary mb-5 select-none">
                  Treatments Directory
                </h4>

                <div className="flex flex-col gap-3">
                  {services.map((serv) => (
                    <div
                      key={serv._id}
                      className="bg-light-gray-bg border border-card-border rounded-2xl p-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex flex-col text-left max-w-sm">
                        <span className="font-sans font-bold text-xs text-text-primary">{serv.name}</span>
                        <p className="text-[10px] text-text-secondary leading-relaxed mt-1 line-clamp-2">{serv.shortDescription}</p>
                        <span className="text-[10px] font-bold text-primary mt-2 font-mono">Price: PKR {serv.price?.from} - {serv.price?.to}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => startEditService(serv)}
                          className="p-2 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-full transition-colors cursor-pointer"
                          title="Edit Treatment"
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => handleDeleteService(serv._id)}
                          className="p-2 bg-danger/10 text-danger hover:bg-danger hover:text-white rounded-full transition-colors cursor-pointer shrink-0"
                          title="Delete Service"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

      {/* 5. EDIT DOCTOR GLASS MODAL OVERLAY */}
      {editingDoctor && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[99999] flex items-center justify-center p-4 select-none">
          <div className="bg-white border border-card-border rounded-3xl p-6 shadow-2xl max-w-sm w-full animate-fade-in flex flex-col text-left">
            <div className="flex justify-between items-center pb-4 border-b border-card-border mb-4">
              <h4 className="font-sans font-bold text-sm text-text-primary">Update Clinical Specialist</h4>
              <button
                onClick={() => setEditingDoctor(null)}
                className="w-7 h-7 rounded-full bg-light-gray-bg text-text-secondary hover:text-text-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleEditDoctorSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <ImageUpload
                  label="Avatar Photo"
                  value={editDocAvatar}
                  onChange={setEditDocAvatar}
                />
                <ImageUpload
                  label="Cover Image"
                  value={editDocCoverImage}
                  onChange={setEditDocCoverImage}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Doctor Name</label>
                <input
                  type="text"
                  required
                  value={editDocName}
                  onChange={(e) => setEditDocName(e.target.value)}
                  className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Specialty</label>
                <select
                  value={editDocSpecialty}
                  onChange={(e) => setEditDocSpecialty(e.target.value)}
                  className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                >
                  <option value="Dentist">Dentist</option>
                  <option value="Cosmetic Dentist">Cosmetic Dentist</option>
                  <option value="Orthodontist">Orthodontist</option>
                  <option value="Pedodontist">Pedodontist</option>
                  <option value="Cardiologist">Cardiologist</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Consultation Fee (PKR)</label>
                <input
                  type="number"
                  required
                  value={editDocFee}
                  onChange={(e) => setEditDocFee(parseInt(e.target.value))}
                  className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex items-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setEditingDoctor(null)}
                  className="flex-1 bg-light-gray-bg hover:bg-card-border/10 text-text-secondary font-sans font-semibold text-xs rounded-full py-3 transition-all cursor-pointer text-center"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3 transition-all cursor-pointer text-center hover:shadow-md"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. EDIT SERVICE GLASS MODAL OVERLAY */}
      {editingService && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[99999] flex items-center justify-center p-4 select-none">
          <div className="bg-white border border-card-border rounded-3xl p-6 shadow-2xl max-w-sm w-full animate-fade-in flex flex-col text-left">
            <div className="flex justify-between items-center pb-4 border-b border-card-border mb-4">
              <h4 className="font-sans font-bold text-sm text-text-primary">Update Treatment Details</h4>
              <button
                onClick={() => setEditingService(null)}
                className="w-7 h-7 rounded-full bg-light-gray-bg text-text-secondary hover:text-text-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleEditServiceSubmit} className="flex flex-col gap-4">
              <ImageUpload
                label="Treatment Image"
                value={editServImage}
                onChange={setEditServImage}
              />

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Treatment Title</label>
                <input
                  type="text"
                  required
                  value={editServName}
                  onChange={(e) => setEditServName(e.target.value)}
                  className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Short Description</label>
                <textarea
                  rows={3}
                  required
                  value={editServDesc}
                  onChange={(e) => setEditServDesc(e.target.value)}
                  className="bg-light-gray-bg border border-card-border rounded-2xl py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors resize-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-text-primary">Price From (PKR)</label>
                  <input
                    type="number"
                    required
                    value={editServPriceFrom}
                    onChange={(e) => setEditServPriceFrom(parseInt(e.target.value))}
                    className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-text-primary">Price To (PKR)</label>
                  <input
                    type="number"
                    required
                    value={editServPriceTo}
                    onChange={(e) => setEditServPriceTo(parseInt(e.target.value))}
                    className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="flex-1 bg-light-gray-bg hover:bg-card-border/10 text-text-secondary font-sans font-semibold text-xs rounded-full py-3 transition-all cursor-pointer text-center"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3 transition-all cursor-pointer text-center hover:shadow-md"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      </div>
    </div>
  </div>
  );
}
