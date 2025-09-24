import { generateDailyMotivationalLine } from '@/ai/flows/generate-daily-motivational-lines';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { Suspense } from 'react';

async function Affirmation() {
  const affirmation = await generateDailyMotivationalLine({
    mood: 'neutral',
    userName: 'friend',
  });

  return (
    <p className="text-lg italic">
      &ldquo;{affirmation.motivationalLine}&rdquo;
    </p>
  );
}

function AffirmationSkeleton() {
    return <div className="h-8 w-full animate-pulse rounded-md bg-muted"></div>
}

export default function DailyAffirmation() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          <span>Today's Affirmation</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-grow items-center justify-center">
        <Suspense fallback={<AffirmationSkeleton />}>
          <Affirmation />
        </Suspense>
      </CardContent>
    </Card>
  );
}
