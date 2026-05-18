'use client';

import { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend 
} from 'recharts';

export default function AnalyticsCharts() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-80 bg-light-gray-bg border border-card-border rounded-2xl animate-pulse flex items-center justify-center text-xs text-text-secondary">
        Rendering clinical analytics modules...
      </div>
    );
  }

  // Sample medical statistics
  const monthlyData = [
    { name: 'Jan', appointments: 45 },
    { name: 'Feb', appointments: 52 },
    { name: 'Mar', appointments: 78 },
    { name: 'Apr', appointments: 95 },
    { name: 'May', appointments: 120 },
    { name: 'Jun', appointments: 145 },
  ];

  const specialtyData = [
    { name: 'Cosmetic', value: 40, color: '#1565C0' },
    { name: 'Implants', value: 25, color: '#00BCD4' },
    { name: 'Whitening', value: 20, color: '#FFB300' },
    { name: 'Emergency', value: 15, color: '#E53935' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full select-none font-sans">
      
      {/* Chart 1: Appointments Trend (7/12 width) */}
      <div className="lg:col-span-7 bg-white border border-card-border rounded-3xl p-5 sm:p-6 shadow-sm">
        <h4 className="font-bold text-xs text-text-secondary uppercase tracking-wider mb-5 text-left">
          Appointments Growth Trend (H1 2026)
        </h4>
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748B' }} stroke="#CBD5E1" />
              <YAxis tick={{ fontSize: 10, fill: '#64748B' }} stroke="#CBD5E1" />
              <Tooltip contentStyle={{ fontSize: '11px', fontFamily: 'sans-serif', borderRadius: '8px' }} />
              <Bar dataKey="appointments" fill="#1565C0" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Treatment Shares (5/12 width) */}
      <div className="lg:col-span-5 bg-white border border-card-border rounded-3xl p-5 sm:p-6 shadow-sm">
        <h4 className="font-bold text-xs text-text-secondary uppercase tracking-wider mb-5 text-left">
          Treatments Demand Distribution
        </h4>
        <div className="w-full h-72 flex flex-col items-center justify-center relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={specialtyData}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {specialtyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
              <Legend verticalAlign="bottom" height={36} iconSize={8} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
            </PieChart>
          </ResponsiveContainer>
          {/* Centered label */}
          <div className="absolute top-[40%] flex flex-col items-center select-none pointer-events-none">
            <span className="font-mono text-xl font-bold text-text-primary">100%</span>
            <span className="text-[9px] font-semibold text-text-secondary mt-0.5 uppercase tracking-wide">Share</span>
          </div>
        </div>
      </div>

    </div>
  );
}
