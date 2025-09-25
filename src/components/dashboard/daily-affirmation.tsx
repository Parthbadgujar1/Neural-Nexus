// src/components/dashboard/daily-affirmation.tsx
'use client';
import { generateDailyMotivationalLine } from '@/ai/flows/generate-daily-motivational-lines';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Sparkles, AlertCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

function AffirmationSkeleton() {
  return <div className="h-8 w-full animate-pulse rounded-md bg-muted"></div>;
}

export default function DailyAffirmation() {
  const [affirmation, setAffirmation] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    generateDailyMotivationalLine({
      mood: 'neutral',
      userName: 'friend',
    })
      .then((res) => {
        setAffirmation(res.motivationalLine);
      })
      .catch((err: any) => {
        console.error('Error generating affirmation:', err);
        if (err.message && err.message.includes('429')) {
          setError("The affirmation service is currently busy. Please try again in a moment.");
        } else {
          setError("Could not load an affirmation right now.");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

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
        ) : error ? (
            <div className="text-center text-destructive flex flex-col items-center gap-2">
                <AlertCircle className="h-6 w-6" />
                <p className="text-sm">{error}</p>
            </div>
        ) : (
          <p className="text-lg italic">&ldquo;{affirmation}&rdquo;</p>
        )}
      </CardContent>
    </Card>
  );
}
