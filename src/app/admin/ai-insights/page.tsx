'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Brain, Sparkles, MessageSquare, TrendingUp, HelpCircle, CheckCircle, Lightbulb } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';
import Link from 'next/link';

export default function AIInsightsDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>({
    totalChats: 48,
    conversionRate: 35.5,
    csatScore: 4.8,
    escalationRate: 12.0
  });

  // Authenticate admin access
  useEffect(() => {
    if (status === 'authenticated') {
      if ((session.user as any).role !== 'admin') {
        router.push('/dashboard');
      } else {
        setLoading(false);
      }
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status]);

  // High-fidelity structured metrics data
  const intentData = [
    { name: 'Intake Booking', value: 45, color: '#1565C0' },
    { name: 'FAQ Inquiry', value: 30, color: '#00BCD4' },
    { name: 'Urgent Pain Alerts', value: 15, color: '#E91E63' },
    { name: 'Support escalation', value: 10, color: '#9E9E9E' }
  ];

  const weeklyTrafficData = [
    { day: 'Mon', chats: 12, bookings: 4 },
    { day: 'Tue', chats: 19, bookings: 6 },
    { day: 'Wed', chats: 15, bookings: 5 },
    { day: 'Thu', chats: 22, bookings: 9 },
    { day: 'Fri', chats: 30, bookings: 12 },
    { day: 'Sat', chats: 25, bookings: 8 },
    { day: 'Sun', chats: 8, bookings: 2 }
  ];

  const knowledgeGaps = [
    { question: 'Do you offer nitrous oxide sedation?', timesAsked: 8, category: 'FAQ' },
    { question: 'What is the pricing scale for Invisalign teeth correction?', timesAsked: 6, category: 'Pricing' },
    { question: 'How long do I need to stay in Karachi after E-Max veneers?', timesAsked: 5, category: 'Policies' },
    { question: 'Can I get root canal treatments done on credit card installment plans?', timesAsked: 4, category: 'FAQ' }
  ];

  const suggestedActions = [
    {
      title: 'Invisalign Teeth Correction FAQ Gap Detected',
      desc: 'Patients asked about Invisalign orthodontics pricing 6 times this week. Add a specialized pricing article to instantly update Aria.',
      actionLabel: 'Create Article',
      actionUrl: '/admin/ai-knowledge'
    },
    {
      title: 'Active Friday Booking Spike Alert',
      desc: 'Friday chat traffic peaked at 30 inquiries with 12 conversions. Consider adding more slots for Dr. Sarah Chiswick to handle demand.',
      actionLabel: 'Adjust Scheduling',
      actionUrl: '/admin'
    },
    {
      title: 'Sedation Dentistry Interest Rising',
      desc: 'Nitrous oxide inquiries are up 40%. Drafting an aftercare or operational guide will reduce human escalation transfers.',
      actionLabel: 'Draft Guide',
      actionUrl: '/admin/ai-knowledge'
    }
  ];

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-light-gray-bg flex items-center justify-center py-20 select-none">
        <div className="flex flex-col items-center">
          <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-text-secondary mt-3">Synthesizing clinical insights...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-gray-bg py-12 px-6 md:px-12 relative z-10 text-left font-sans select-none">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Header Navigation */}
        <div className="flex items-center gap-3.5 pb-4 border-b border-card-border">
          <Link
            href="/admin"
            className="w-9 h-9 rounded-full bg-white border border-card-border flex items-center justify-center text-text-secondary hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
          </Link>
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">ADMIN PORTAL / INTELLIGENCE</span>
            <h1 className="font-serif text-2xl md:text-3xl text-text-primary mt-0.5">AI Insights Suite</h1>
          </div>
        </div>

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Conversations today', val: stats.totalChats, desc: '+15% from last week', icon: <MessageSquare size={18} className="text-primary" /> },
            { label: 'Chat scheduled rate', val: `${stats.conversionRate}%`, desc: 'Swiss-standard conversion', icon: <TrendingUp size={18} className="text-success" /> },
            { label: 'Aria satisfaction (CSAT)', val: `⭐ ${stats.csatScore}`, desc: 'Patient feedback reviews', icon: <CheckCircle size={18} className="text-warning" /> },
            { label: 'Escalation transfers', val: `${stats.escalationRate}%`, desc: 'Human desk handoffs', icon: <HelpCircle size={18} className="text-text-secondary" /> }
          ].map((stat) => (
            <div key={stat.label} className="bg-white border border-card-border rounded-2xl p-5 flex flex-col text-left">
              <div className="flex items-center justify-between text-text-secondary">
                <span className="font-sans text-[9px] font-bold uppercase tracking-wider">{stat.label}</span>
                {stat.icon}
              </div>
              <span className="font-mono font-bold text-xl sm:text-2xl mt-3 text-text-primary leading-none">
                {stat.val}
              </span>
              <span className="text-[9px] font-semibold text-text-secondary/70 mt-2">
                {stat.desc}
              </span>
            </div>
          ))}
        </div>

        {/* Graphics Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          
          {/* LEFT: Weekly chats flow (7/12 width) */}
          <div className="lg:col-span-7 bg-white border border-card-border rounded-3xl p-6 shadow-sm flex flex-col gap-6">
            <h3 className="font-sans font-bold text-sm text-text-primary select-none flex items-center gap-2">
              <TrendingUp size={16} className="text-primary" />
              <span>Weekly Inquiries & Scheduled Bookings Traffic</span>
            </h3>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyTrafficData}>
                  <defs>
                    <linearGradient id="colorChats" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1565C0" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#1565C0" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip contentStyle={{ fontSize: 10, borderRadius: 10 }} />
                  <Area type="monotone" dataKey="chats" stroke="#1565C0" fillOpacity={1} fill="url(#colorChats)" strokeWidth={2} name="Total Chats" />
                  <Bar dataKey="bookings" fill="#00BCD4" radius={[4, 4, 0, 0]} barSize={12} name="Bookings" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RIGHT: Patient intents share (5/12 width) */}
          <div className="lg:col-span-5 bg-white border border-card-border rounded-3xl p-6 shadow-sm flex flex-col gap-6">
            <h3 className="font-sans font-bold text-sm text-text-primary select-none flex items-center gap-2">
              <Brain size={16} className="text-primary" />
              <span>Patient Intent Classification Share</span>
            </h3>

            <div className="h-[220px] w-full flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={intentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {intentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 10, borderRadius: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legends */}
            <div className="grid grid-cols-2 gap-2 mt-2 select-none text-[10px] font-sans font-semibold text-text-secondary">
              {intentData.map((entry) => (
                <div key={entry.name} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                  <span className="line-clamp-1">{entry.name} ({entry.value}%)</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Knowledge Gaps & Suggested Actions Suite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          
          {/* LEFT: Unanswered queries gaps tracker (7/12 width) */}
          <div className="lg:col-span-7 bg-white border border-card-border rounded-3xl p-6 shadow-sm overflow-hidden flex flex-col">
            <h3 className="font-sans font-bold text-sm text-text-primary mb-5 select-none flex items-center gap-2">
              <HelpCircle size={16} className="text-primary" />
              <span>Patient Knowledge Gaps Tracker</span>
            </h3>

            <div className="flex flex-col gap-3.5">
              {knowledgeGaps.map((gap, i) => (
                <div
                  key={i}
                  className="bg-light-gray-bg border border-card-border rounded-2xl p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex flex-col text-left max-w-sm">
                    <span className="font-sans font-semibold text-xs text-text-primary">
                      {`"${gap.question}"`}
                    </span>
                    <span className="text-[9px] font-bold text-primary uppercase mt-1">
                      Category: {gap.category} · Asked {gap.timesAsked} times
                    </span>
                  </div>

                  <Link
                    href="/admin/ai-knowledge"
                    className="bg-primary hover:bg-primary/95 text-white font-sans font-bold text-[9px] uppercase tracking-wider py-1.5 px-4 rounded-full transition-all cursor-pointer shadow-sm shrink-0"
                  >
                    Add FAQ
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Dynamic operational recommendations (5/12 width) */}
          <div className="lg:col-span-5 bg-white border border-card-border rounded-3xl p-6 shadow-sm flex flex-col">
            <h3 className="font-sans font-bold text-sm text-text-primary mb-5 select-none flex items-center gap-2">
              <Lightbulb size={16} className="text-primary animate-pulse" />
              <span>Operational AI Recommendations</span>
            </h3>

            <div className="flex flex-col gap-4 flex-grow">
              {suggestedActions.map((act, i) => (
                <div key={i} className="flex flex-col gap-2 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                  <span className="font-sans font-bold text-xs text-text-primary flex items-center gap-1.5">
                    <Sparkles size={12} className="text-primaryshrink-0" />
                    {act.title}
                  </span>
                  <p className="font-sans text-[10px] text-text-secondary leading-relaxed">
                    {act.desc}
                  </p>
                  <Link
                    href={act.actionUrl}
                    className="font-sans font-bold text-[9px] text-primary hover:text-accent uppercase tracking-wider transition-colors self-start mt-1 flex items-center gap-1"
                  >
                    <span>{act.actionLabel}</span>
                    <span>→</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
