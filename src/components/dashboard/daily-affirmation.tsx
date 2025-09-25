// src/components/dashboard/daily-affirmation.tsx
'use client';
import { generateDailyMotivationalLine } from '@/ai/flows/generate-daily-motivational-lines';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useTranslations } from 'next-intl';
import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

function AffirmationSkeleton() {
  return <div className="h-8 w-full animate-pulse rounded-md bg-muted"></div>;
}

export default function DailyAffirmation() {
  const t = useTranslations('DailyAffirmation');
  const [affirmation, setAffirmation] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateDailyMotivationalLine({
      mood: 'neutral',
      userName: 'friend',
    })
      .then((res) => {
        setAffirmation(res.motivationalLine);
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
          <span>{t('title')}</span>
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
