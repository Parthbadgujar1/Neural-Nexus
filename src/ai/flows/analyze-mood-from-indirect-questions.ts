'use server';
/**
 * @fileOverview Analyzes user mood based on indirect questions and provides a triage level and recommendations.
 *
 * - analyzeMood - A function that analyzes mood and returns a triage level and recommendations.
 * - AnalyzeMoodInput - The input type for the analyzeMood function.
 * - AnalyzeMoodOutput - The return type for the analyzeMood function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { moodQuestions } from '@/lib/mood-questions';

const AnalyzeMoodInputSchema = z.object({
  answers: z
    .record(z.number())
    .describe('A map of question IDs to answer scores (0-3).'),
});
export type AnalyzeMoodInput = z.infer<typeof AnalyzeMoodInputSchema>;

const AnalyzeMoodOutputSchema = z.object({
  triage: z
    .enum(['low', 'moderate', 'high', 'crisis'])
    .describe('The triage level based on the mood analysis. low=good, moderate=some concerns, high/crisis=significant concerns.'),
  summary: z
    .string()
    .describe('A conversational, empathetic summary of the analysis and personalized, actionable recommendations. Use markdown for formatting, like lists.'),
});
export type AnalyzeMoodOutput = z.infer<typeof AnalyzeMoodOutputSchema>;

export async function analyzeMood(input: AnalyzeMoodInput): Promise<AnalyzeMoodOutput> {
  return analyzeMoodFlow(input);
}

const questionsText = moodQuestions.map(q => `* ${q.id}: ${q.text}\n${q.options.map(o => `  - ${o.value}: ${o.label}`).join('\n')}`).join('\n\n');

const prompt = ai.definePrompt({
  name: 'analyzeMoodPrompt',
  input: {schema: AnalyzeMoodInputSchema},
  output: {schema: AnalyzeMoodOutputSchema},
  prompt: `You are an AI mental health assistant. Your role is to provide a gentle, supportive, and non-clinical analysis of a user's mood based on their answers to a self-check-in questionnaire.

The user has provided answers to the following questions. The answers are scored from 0 for the most positive response to 3 for the most negative response. A higher total score indicates more distress.

**Questions and Scoring Guide:**
${questionsText}

**User's Answers:**
\`\`\`json
{{{answers}}}
\`\`\`

**Your Task:**

1.  **Analyze the Answers:** Review the user's answers. Identify patterns and areas of concern (e.g., social isolation, high stress, low self-compassion, feelings of hopelessness).

2.  **Determine Triage Level:** Based on the overall score and the severity of the answers, classify the user's state into one of four triage levels:
    *   **low:** Generally positive outlook. Minimal concerns. (Scores 0-10)
    *   **moderate:** Some areas of concern are noted. Might be feeling a bit down or stressed. (Scores 11-20)
    *   **high:** Significant concerns are present across multiple areas. User is likely struggling. (Scores 21-30)
    *   **crisis:** Answers indicate extreme distress, overwhelming feelings, or potential crisis (e.g., feeling completely lost, detached, and isolated). (Scores 31+)

3.  **Write Summary and Recommendations:**
    *   Begin with an empathetic and validating statement.
    *   In a conversational tone, provide a short summary of what their answers suggest (e.g., "It sounds like you've been feeling a bit disconnected lately, and stress might be piling up.").
    *   Offer 2-3 **personalized, simple, and actionable** recommendations based on their specific answers. Use a markdown list. For example, if they report social disconnection, suggest a small step like texting a friend. If they report no time for self-care, suggest a 5-minute activity.
    *   Keep the tone encouraging, not prescriptive or alarming.
    *   **Crucially, end with a reminder that this is a self-check-in tool, not a diagnosis, and encourage them to seek professional help if they are struggling.**

**Example Output:**
{
  "triage": "moderate",
  "summary": "Thank you for sharing that. It sounds like things have been a bit heavy lately, and you're feeling the weight of your to-do list while also not getting enough time to recharge.\\n\\nHere are a couple of small things you might consider:\\n- **Find a 5-minute breather:** Since time is tight, could you try just one 5-minute activity for yourself today? This could be listening to a favorite song without distractions or stepping outside for a moment of fresh air.\\n- **Acknowledge one small win:** With your to-do list feeling overwhelming, try to identify one small thing you did get done and give yourself credit for it.\\n\\nRemember, this is just a snapshot, not a diagnosis. If these feelings of being overwhelmed continue, talking to a friend, family member, or a professional can make a world of difference."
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
