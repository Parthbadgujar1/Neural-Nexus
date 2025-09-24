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
import { Loader2, Sparkles, Info } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Make all fields optional for partial submissions
const formSchema = z.object(
  moodQuestions.reduce((acc, q) => {
    acc[q.id] = z.string().optional();
    return acc;
  }, {} as Record<string, z.ZodString | z.ZodOptional<z.ZodString>>)
);

type FormValues = z.infer<typeof formSchema>;

export default function CheckInPage() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeMoodOutput | null>(null);
  const [submittedAnswers, setSubmittedAnswers] = useState<FormValues | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPartial, setIsPartial] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: moodQuestions.reduce((acc, q) => ({ ...acc, [q.id]: undefined }), {}),
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setAnalysisResult(null);
    setSubmittedAnswers(data);

    let answeredCount = 0;
    const answers = Object.entries(data).reduce((acc, [key, value]) => {
      if (value !== undefined) {
        const parsedValue = parseInt(value, 10);
        if (!isNaN(parsedValue)) {
            acc[key] = parsedValue;
            answeredCount++;
        }
      }
      return acc;
    }, {} as Record<string, number>);

    setIsPartial(answeredCount < moodQuestions.length);

    if (Object.keys(answers).length === 0) {
      setAnalysisResult({
        triage: 'low',
        summary: 'It looks like you haven\'t answered any questions yet. Please select at least one answer to see your summary.'
      });
      setLoading(false);
      return;
    }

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

  const getTriageClasses = (triage: string) => {
    switch (triage) {
      case 'high':
      case 'crisis':
        return 'bg-destructive/10 border-destructive text-destructive';
      case 'moderate':
        return 'bg-yellow-400/10 border-yellow-500 text-yellow-600';
      default:
        return 'bg-purple-400/10 border-purple-500 text-purple-600';
    }
  }

  const handleRestart = () => {
    setAnalysisResult(null);
    setSubmittedAnswers(null);
    setIsPartial(false);
    form.reset();
  }

  if (loading) {
    return (
        <Card className="flex flex-col items-center justify-center p-8 text-center">
            <CardHeader>
                <CardTitle>Analyzing your reflection...</CardTitle>
                <CardDescription>Our AI is carefully considering your responses.</CardDescription>
            </CardHeader>
            <CardContent>
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </CardContent>
        </Card>
    )
  }

  if (analysisResult) {
    return (
      <Card className="animate-in fade-in-50 duration-500">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Your Reflection Summary</CardTitle>
          <CardDescription>Thank you for taking the time to connect with yourself.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className={cn("rounded-lg border p-4 text-center", getTriageClasses(analysisResult.triage))}>
            <p className="text-sm font-semibold uppercase tracking-wider">Your Wellness Level</p>
            <p className={`text-2xl font-bold capitalize`}>{analysisResult.triage}</p>
          </div>

          <Accordion type="single" collapsible className="w-full rounded-lg border bg-muted/30 text-sm">
              <AccordionItem value="item-1" className="border-b-0">
                <AccordionTrigger className="px-4 py-3 text-muted-foreground hover:no-underline">
                  How is this level determined?
                </AccordionTrigger>
                <AccordionContent className="px-4">
                  <ul className="list-disc pl-5 text-muted-foreground space-y-1">
                    <li><span className="font-semibold">Low (0-20):</span> Generally positive outlook with minimal concerns.</li>
                    <li><span className="font-semibold">Moderate (21-40):</span> Some areas of concern noted; might be feeling down or stressed.</li>
                    <li><span className="font-semibold">High (41-60):</span> Significant concerns present; user is likely struggling.</li>
                    <li><span className="font-semibold">Crisis (61+):</span> Answers indicate extreme distress or potential crisis.</li>
                  </ul>
                   <p className="mt-2 text-xs text-muted-foreground">*Score ranges are approximate for a fully completed reflection.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          
          <div className="space-y-2 rounded-lg border bg-card p-4">
            <h3 className="font-semibold flex items-center gap-2"><Sparkles className="text-primary"/> Insights & Suggestions</h3>
            <div className="text-muted-foreground whitespace-pre-line prose-sm prose-p:my-2 prose-ul:my-2" dangerouslySetInnerHTML={{ __html: analysisResult.summary.replace(/\n/g, '<br />') }} />
          </div>

          {isPartial && (
            <Alert variant="default" className="border-primary/50 bg-primary/5 text-primary-foreground">
              <Info className="h-4 w-4 text-primary" />
              <AlertTitle className="text-primary/90">For a Fuller Picture</AlertTitle>
              <AlertDescription className="text-primary/80">
                You skipped some questions. For a more complete analysis next time, try to answer them all.
              </AlertDescription>
            </Alert>
          )}

          {submittedAnswers && (
            <Accordion type="single" collapsible className="w-full rounded-lg border px-4">
              <AccordionItem value="item-1" className="border-b-0">
                <AccordionTrigger className="py-4 hover:no-underline">View Your Answers</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-4 pt-2">
                    {moodQuestions.map((q, index) => {
                      const answer = submittedAnswers[q.id];
                      const isAnswered = answer !== undefined;
                      const answerLabel = isAnswered ? q.options.find(opt => opt.value.toString() === answer)?.label : "Not answered";

                      return (
                        <li key={q.id} className={cn("border-t pt-4", !isAnswered && "opacity-60")}>
                          <p className="font-semibold text-sm">{index + 1}. {q.text}</p>
                          <p className={cn("text-sm mt-1", isAnswered ? "text-muted-foreground" : "font-semibold text-destructive")}>
                            &rarr; {answerLabel}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}

          <p className="text-xs text-muted-foreground text-center pt-4">
            Remember, this is not a diagnosis. It's a tool for self-awareness. If you are in crisis, please seek immediate help.
          </p>
        </CardContent>
        <CardFooter className="justify-center">
          <Button onClick={handleRestart}>Take Again</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Reflection</CardTitle>
        <CardDescription>
          Take a moment to reflect on your well-being. Your answers are private.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {moodQuestions.map((q, index) => (
              <FormField
                key={q.id}
                control={form.control}
                name={q.id as keyof FormValues}
                render={({ field }) => (
                  <FormItem 
                    className="space-y-4 rounded-lg border p-6 transition-all duration-300 animate-in fade-in-50 slide-in-from-bottom-10 hover:border-primary/50"
                    style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'backwards' }}
                  >
                    <FormLabel className="text-base font-semibold">{index + 1}. {q.text}</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
                      >
                        {q.options.map(opt => (
                          <FormItem key={opt.value} className="flex items-center">
                            <FormControl>
                                <RadioGroupItem value={opt.value.toString()} id={`${q.id}-${opt.value}`} className="peer sr-only"/>
                            </FormControl>
                            <FormLabel 
                                htmlFor={`${q.id}-${opt.value}`}
                                className="flex-1 cursor-pointer rounded-md border-2 border-muted bg-popover p-4 font-normal transition-all duration-200 ease-in-out hover:scale-[1.02] hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:scale-[1.02] peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                              {opt.label}
                            </FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <div className="pt-4">
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                See My Summary
                </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
