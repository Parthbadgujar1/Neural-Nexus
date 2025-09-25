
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
    .describe('A map of question IDs to answer scores (0-3). This may be a partial list if the user skipped some questions.'),
});
export type AnalyzeMoodInput = z.infer<typeof AnalyzeMoodInputSchema>;

const AnalyzeMoodInternalInputSchema = z.object({
  answers: z.record(z.number()),
  totalScore: z.number(),
  answeredQuestionsCount: z.number(),
  adjustedScore: z.number(),
})
type AnalyzeMoodInternalInput = z.infer<typeof AnalyzeMoodInternalInputSchema>;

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
  input: {schema: AnalyzeMoodInternalInputSchema},
  output: {schema: AnalyzeMoodOutputSchema},
  prompt: `You are an AI mental health assistant. Your role is to provide a gentle, supportive, and non-clinical analysis of a user's mood based on their answers to a self-check-in questionnaire.

The user has provided answers to the following questions. The answers are scored from 0 for the most positive response to 3 for the most negative response. A higher total score indicates more distress.

**Questions and Scoring Guide:**
${questionsText}

**User's Data:**
*   Answered Questions: {{answeredQuestionsCount}} out of 25
*   Total Score: {{totalScore}}
*   Adjusted Score (normalized to 100): {{adjustedScore}}
*   Answers:
    \`\`\`json
    {{{answers}}}
    \`\`\`

**Your Task:**

1.  **Determine Triage Level:** Use the **Adjusted Score** to classify the user's state. The score is normalized to a 0-100 scale, where 100 is the most distress.
    *   **low:** Adjusted Score 0-25. Generally positive outlook.
    *   **moderate:** Adjusted Score 26-50. Some areas of concern are noted.
    *   **high:** Adjusted Score 51-75. Significant concerns are present.
    *   **crisis:** Adjusted Score 76-100. Answers indicate extreme distress or potential crisis.

2.  **Analyze the Answers & Write Summary:**
    *   Review the specific answers provided. Identify patterns and areas of concern (e.g., social isolation, high stress, low self-compassion).
    *   Begin with an empathetic and validating statement.
    *   In a conversational tone, provide a short summary of what their answers suggest (e.g., "It sounds like you've been feeling a bit disconnected lately, and stress might be piling up.").
    *   If the user skipped questions (answeredQuestionsCount < 25), you must gently mention it. For example: "Based on the questions you answered, it seems..." or "From the areas you touched on, it sounds like...".
    *   Offer 2-3 **personalized, simple, and actionable** recommendations based on their specific answers. Use a markdown list. For example, if they report social disconnection, suggest a small step like texting a friend.
    *   Keep the tone encouraging, not prescriptive or alarming.
    *   **Crucially, end with a reminder that this is a self-check-in tool, not a diagnosis, and encourage them to seek professional help if they are struggling.**

**Example Output (Partial Answers):**
{
  "triage": "moderate",
  "summary": "Thank you for sharing that. From the areas you touched on, it sounds like things have been a bit heavy lately, and you're feeling the weight of your to-do list.\\n\\nHere are a couple of small things you might consider:\\n- **Find a 5-minute breather:** Since time is tight, could you try just one 5-minute activity for yourself today?\\n- **Acknowledge one small win:** With your to-do list feeling overwhelming, try to identify one small thing you did get done and give yourself credit for it.\\n\\nRemember, this is just a snapshot based on your responses, not a diagnosis. If these feelings continue, talking to a friend, family member, or a professional can make a world of difference."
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
    const answeredQuestionsCount = Object.keys(input.answers).length;
    const totalScore = Object.values(input.answers).reduce((sum, val) => sum + val, 0);

    // Maximum possible score for the answered questions (max score per question is 3)
    const maxPossibleScore = answeredQuestionsCount * 3;

    // Normalize the score to a 0-100 scale to make it comparable regardless of question count.
    // If no questions answered, score is 0.
    const adjustedScore = maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 0;
    
    const internalInput: AnalyzeMoodInternalInput = {
      answers: input.answers,
      totalScore,
      answeredQuestionsCount,
      adjustedScore,
    }

    const {output} = await prompt(internalInput);
    return output!;
  }
);
