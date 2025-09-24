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
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const questions = [
  { id: 'q1', text: "Over the last 2 weeks, how often have you felt a lack of interest or pleasure in doing things?" },
  { id: 'q2', text: "How often have you felt down, depressed, or hopeless?" },
  { id: 'q3', text: "How often have you had trouble falling or staying asleep, or sleeping too much?" },
  { id: 'q4', text: "How often have you felt tired or had little energy?" },
  { id: 'q5', text: "How often have you had a poor appetite or been overeating?" },
];

const options = [
  { value: 0, label: "Not at all" },
  { value: 1, label: "Several days" },
  { value: 2, label: "More than half the days" },
  { value: 3, label: "Nearly every day" },
  { value: 4, label: "Every single day" }
];

const FormSchema = z.object({
  q1: z.string(),
  q2: z.string(),
  q3: z.string(),
  q4: z.string(),
  q5: z.string(),
});

type FormValues = z.infer<typeof FormSchema>;

export default function CheckInPage() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeMoodOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      q1: "0", q2: "0", q3: "0", q4: "0", q5: "0",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setAnalysisResult(null);

    const answers = {
      q1: parseInt(data.q1, 10),
      q2: parseInt(data.q2, 10),
      q3: parseInt(data.q3, 10),
      q4: parseInt(data.q4, 10),
      q5: parseInt(data.q5, 10),
    };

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
            <h3 className="font-semibold">Summary:</h3>
            <p className="text-muted-foreground">{analysisResult.summary}</p>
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
        <CardTitle>Quick Check-in</CardTitle>
        <CardDescription>
          Answer a few questions to reflect on your well-being.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {questions.map((q) => (
              <FormField
                key={q.id}
                control={form.control}
                name={q.id as keyof FormValues}
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>{q.text}</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value.toString()}
                        className="flex flex-col space-y-1"
                      >
                        {options.map(opt => (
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
