'use server';
/**
 * @fileOverview Analyzes user mood based on indirect questions and provides a triage level.
 *
 * - analyzeMood - A function that analyzes mood and returns a triage level.
 * - AnalyzeMoodInput - The input type for the analyzeMood function.
 * - AnalyzeMoodOutput - The return type for the analyzeMood function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeMoodInputSchema = z.object({
  answers: z
    .record(z.number())
    .describe('A map of question IDs to answer scores (0-4).'),
});
export type AnalyzeMoodInput = z.infer<typeof AnalyzeMoodInputSchema>;

const AnalyzeMoodOutputSchema = z.object({
  triage: z
    .enum(['low', 'moderate', 'high', 'crisis'])
    .describe('The triage level based on the mood analysis.'),
  summary: z
    .string()
    .describe('A short summary of the analysis, highlighting key concerns.'),
});
export type AnalyzeMoodOutput = z.infer<typeof AnalyzeMoodOutputSchema>;

export async function analyzeMood(input: AnalyzeMoodInput): Promise<AnalyzeMoodOutput> {
  return analyzeMoodFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMoodPrompt',
  input: {schema: AnalyzeMoodInputSchema},
  output: {schema: AnalyzeMoodOutputSchema},
  prompt: `You are an AI mental health assistant. Analyze the user's mood based on their answers to the following indirect questions. Provide a triage level (low, moderate, high, crisis) to guide the support offered.

Answers: {{{answers}}}

Consider the following mapping of answer scores to mood indicators:
- 0-1: Generally positive mood
- 2: Neutral mood or mild concern
- 3-4: Significant concern about mood

Based on the answers, determine the appropriate triage level and a short summary of key concerns. Ensure the triage is accurate but also sensitive to avoid causing unnecessary alarm.

Output in JSON format:
{
  "triage": "triage level",
  "summary": "short summary of key concerns"
}
`,
});

const analyzeMoodFlow = ai.defineFlow(
  {
    name: 'analyzeMoodFlow',
    inputSchema: AnalyzeMoodInputSchema,
    outputSchema: AnalyzeMoodOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
