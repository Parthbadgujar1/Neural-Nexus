// src/components/dashboard/daily-affirmation.tsx
'use client';
import { generateDailyMotivationalLine } from '@/ai/flows/generate-daily-motivational-lines';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

function AffirmationSkeleton() {
  return <div className="h-8 w-full animate-pulse rounded-md bg-muted"></div>;
}

export default function DailyAffirmation() {
  const [affirmation, setAffirmation] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      generateDailyMotivationalLine({
        mood: 'neutral',
        userName: user.displayName?.split(' ')[0] || 'friend',
      })
        .then((res) => {
          setAffirmation(res.motivationalLine);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [user]);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          <span>Today's Affirmation</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-grow items-center justify-center">
        {loading ? (
          <AffirmationSkeleton />
        ) : (
          <p className="text-lg italic">&ldquo;{affirmation}&rdquo;</p>
        )}
      </CardContent>
    </Card>
  );
}
