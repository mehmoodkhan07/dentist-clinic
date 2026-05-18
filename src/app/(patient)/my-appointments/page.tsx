'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function MyAppointmentsRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard?tab=appointments');
  }, [router]);

  return (
    <div className="min-h-screen bg-light-gray-bg flex items-center justify-center py-20 select-none">
      <div className="flex flex-col items-center">
        <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="text-xs text-text-secondary mt-3">Routing to your clinical calendar...</span>
      </div>
    </div>
  );
}
