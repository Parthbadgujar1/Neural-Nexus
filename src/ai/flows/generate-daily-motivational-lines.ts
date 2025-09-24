// src/ai/flows/generate-daily-motivational-lines.ts
'use server';

/**
 * @fileOverview Generates a daily motivational line tailored to the user's recent mood check-ins.
 *
 * - generateDailyMotivationalLine - A function that generates a daily motivational line.
 * - GenerateDailyMotivationalLineInput - The input type for the generateDailyMotivationalLine function.
 * - GenerateDailyMotivationalLineOutput - The return type for the generateDailyMotivationalLine function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDailyMotivationalLineInputSchema = z.object({
  mood: z
    .string()
    .describe(
      'The mood of the user, based on recent mood check-ins. Can be positive, negative, or neutral.'
    ),
  userName: z.string().describe('The name of the user.'),
});
export type GenerateDailyMotivationalLineInput = z.infer<
  typeof GenerateDailyMotivationalLineInputSchema
>;

const GenerateDailyMotivationalLineOutputSchema = z.object({
  motivationalLine: z
    .string()
    .describe('A motivational line tailored to the user.'),
});
export type GenerateDailyMotivationalLineOutput = z.infer<
  typeof GenerateDailyMotivationalLineOutputSchema
>;

export async function generateDailyMotivationalLine(
  input: GenerateDailyMotivationalLineInput
): Promise<GenerateDailyMotivationalLineOutput> {
  return generateDailyMotivationalLineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDailyMotivationalLinePrompt',
  input: {schema: GenerateDailyMotivationalLineInputSchema},
  output: {schema: GenerateDailyMotivationalLineOutputSchema},
  prompt: `You are a motivational expert. Generate a motivational line for {{userName}} that is tailored to their mood.

Mood: {{mood}}`,
});

const generateDailyMotivationalLineFlow = ai.defineFlow(
  {
    name: 'generateDailyMotivationalLineFlow',
    inputSchema: GenerateDailyMotivationalLineInputSchema,
    outputSchema: GenerateDailyMotivationalLineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
