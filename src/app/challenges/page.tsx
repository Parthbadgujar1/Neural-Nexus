// src/app/challenges/page.tsx
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { PartyPopper, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

const dailyChallenges = [
  { id: 'meditate', label: 'Meditate for 5 minutes' },
  { id: 'water', label: 'Drink 8 glasses of water' },
  { id: 'walk', label: 'Take a 15-minute walk outside' },
  { id: 'stretch', label: 'Do a 10-minute stretching routine' },
  { id: 'no-screen', label: 'Have 30 minutes of screen-free time before bed' },
  { id: 'gratitude', label: 'Write down three things you are grateful for' },
];

export default function ChallengesPage() {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [progress, setProgress] = useState(0);
  const [allDone, setAllDone] = useState(false);

  useEffect(() => {
    const completedCount = Object.values(completed).filter(Boolean).length;
    const newProgress = (completedCount / dailyChallenges.length) * 100;
    setProgress(newProgress);
    
    if (newProgress === 100) {
        // Use a timeout to allow the progress bar to animate to 100% first
        const timer = setTimeout(() => setAllDone(true), 500);
        return () => clearTimeout(timer);
    } else {
        setAllDone(false);
    }

  }, [completed]);

  const toggleCompletion = (id: string) => {
    setCompleted((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="flex flex-col gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="text-primary" />
            <span>Daily Wellness Challenges</span>
          </CardTitle>
          <CardDescription>
            Complete these small tasks to improve your well-being.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                    Daily Progress
                </span>
                <span className="text-sm font-bold text-primary">
                    {Math.round(progress)}%
                </span>
            </div>
            <Progress value={progress} className="transition-all duration-500 ease-out" />
          </div>

          <div className="space-y-4">
            {allDone && (
              <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-primary bg-accent/50 p-8 text-center animate-in fade-in zoom-in-95 duration-500">
                <PartyPopper className="h-12 w-12 text-primary" />
                <p className="text-xl font-bold text-primary-foreground">You did it! You crushed all your goals today!</p>
                <p className="text-muted-foreground">Keep up the amazing work.</p>
              </div>
            )}
            {dailyChallenges.map((challenge) => (
              <div
                key={challenge.id}
                className={`flex items-center space-x-4 rounded-md border p-4 transition-all duration-300 ${
                  completed[challenge.id] ? 'bg-accent border-primary/50' : 'bg-transparent'
                }`}
              >
                <Checkbox
                  id={challenge.id}
                  checked={completed[challenge.id] || false}
                  onCheckedChange={() => toggleCompletion(challenge.id)}
                  aria-label={`Mark ${challenge.label} as ${completed[challenge.id] ? 'incomplete' : 'complete'}`}
                />
                <label
                  htmlFor={challenge.id}
                  className={`flex-1 cursor-pointer text-sm font-medium leading-none transition-colors duration-300 ${
                    completed[challenge.id] ? 'text-muted-foreground' : ''
                  }`}
                >
                  {challenge.label}
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
