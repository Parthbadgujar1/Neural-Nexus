// src/app/page.tsx
'use client';
import ClientOnly from '@/components/ui/client-only';
import DailyAffirmation from '@/components/dashboard/daily-affirmation';
import Greeting from '@/components/dashboard/greeting';
import MoodCheckinCard from '@/components/dashboard/mood-checkin-card';
import ResourceHighlights from '@/components/dashboard/resource-highlights';
import SosButton from '@/components/dashboard/sos-button';
import { useAuth } from '@/hooks/use-auth';

export default function Home() {
  const { user } = useAuth();
  
  if (!user) {
    return null; // or a loading spinner
  }

  return (
    <ClientOnly>
      <div className="relative">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-3">
            <Greeting />
          </div>
          <div className="lg:col-span-2">
            <MoodCheckinCard />
          </div>
          <DailyAffirmation />

          <div className="lg:col-span-3">
            <ResourceHighlights />
          </div>
        </div>
        <SosButton />
      </div>
    </ClientOnly>
  );
}
