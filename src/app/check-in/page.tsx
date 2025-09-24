// src/app/check-in/page.tsx
'use client';

import { analyzeMood, AnalyzeMoodOutput } from '@/ai/flows/analyze-mood-from-indirect-questions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { moodQuestions, type MoodQuestion } from '@/lib/mood-questions';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// Dynamically create the Zod schema from the questions
const formSchema = z.object(
  moodQuestions.reduce((acc, q) => {
    acc[q.id] = z.string({ required_error: 'Please select an option.' });
    return acc;
  }, {} as Record<string, z.ZodString>)
);

type FormValues = z.infer<typeof formSchema>;

export default function CheckInPage() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeMoodOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: moodQuestions.reduce((acc, q) => {
      acc[q.id as keyof FormValues] = q.options[0].value.toString();
      return acc;
    }, {} as FormValues),
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setAnalysisResult(null);

    const answers = Object.entries(data).reduce((acc, [key, value]) => {
      acc[key] = parseInt(value, 10);
      return acc;
    }, {} as Record<string, number>);

    try {
      const result = await analyzeMood({ answers });
      setAnalysisResult(result);
    } catch (error) {
      console.error("Error analyzing mood:", error);
      setAnalysisResult({
        triage: 'low',
        summary: 'Could not analyze results at this time. Please try again later.'
      });
    } finally {
      setLoading(false);
    }
  };

  const getTriageColor = (triage: string) => {
    switch (triage) {
      case 'high':
      case 'crisis':
        return 'text-destructive';
      case 'moderate':
        return 'text-yellow-600';
      default:
        return 'text-green-600';
    }
  }

  if (analysisResult) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Check-in Results</CardTitle>
          <CardDescription>Thank you for taking the time to check in with yourself.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold">Triage Level: <span className={`capitalize ${getTriageColor(analysisResult.triage)}`}>{analysisResult.triage}</span></h3>
          </div>
          <div>
            <h3 className="font-semibold">Summary & Recommendations:</h3>
            <p className="text-muted-foreground whitespace-pre-line">{analysisResult.summary}</p>
          </div>
          <p className="text-sm text-muted-foreground pt-4">
            Remember, this is not a diagnosis. It's a tool to help you understand your feelings. If you are in crisis, please seek immediate help.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={() => setAnalysisResult(null)}>Take Again</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mental Wellness Check-in</CardTitle>
        <CardDescription>
          Take a moment to reflect on your well-being. Your answers are private.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {moodQuestions.map((q) => (
              <FormField
                key={q.id}
                control={form.control}
                name={q.id as keyof FormValues}
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-base">{q.text}</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        {q.options.map(opt => (
                          <FormItem key={opt.value} className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value={opt.value.toString()} />
                            </FormControl>
                            <FormLabel className="font-normal">{opt.label}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Analyze My Mood
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
