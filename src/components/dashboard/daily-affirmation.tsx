// src/components/dashboard/daily-affirmation.tsx
'use client';
import { generateDailyMotivationalLine } from '@/ai/flows/generate-daily-motivational-lines';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Sparkles, RefreshCw } from 'lucide-react';
import { useEffect, useState, useCallback } from 'react';
import { fallbackAffirmations } from '@/lib/fallback-affirmations';
import { Button } from '../ui/button';

function AffirmationSkeleton() {
  return <div className="h-8 w-full animate-pulse rounded-md bg-muted"></div>;
}

const getRandomFallback = () => {
    return fallbackAffirmations[Math.floor(Math.random() * fallbackAffirmations.length)];
}

export default function DailyAffirmation() {
  const [affirmation, setAffirmation] = useState('');
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  const fetchAffirmation = useCallback(() => {
    setLoading(true);
    setIsFallback(false);
    generateDailyMotivationalLine({
      mood: 'neutral',
      userName: 'friend',
    })
      .then((res) => {
        setAffirmation(res.motivationalLine);
      })
      .catch((err: any) => {
        console.error('Error generating affirmation, using fallback:', err);
        setAffirmation(getRandomFallback());
        setIsFallback(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchAffirmation();
  }, [fetchAffirmation]);

  const handleRefresh = () => {
    if (isFallback) {
      setAffirmation(getRandomFallback());
    } else {
      fetchAffirmation();
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary" />
            <span>Today's Affirmation</span>
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={handleRefresh} disabled={loading} aria-label="Refresh affirmation">
                <RefreshCw className="h-4 w-4" />
            </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-grow items-center justify-center">
        {loading ? (
          <AffirmationSkeleton />
        ) : (
          <p className="text-lg italic text-center">&ldquo;{affirmation}&rdquo;</p>
        )}
      </CardContent>
    </Card>
  );
}
