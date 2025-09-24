'use server';
/**
 * @fileOverview Summarizes user intents in a chatbot conversation for analytics, without full transcripts unless consent is given.
 *
 * - summarizeChatbotConversationIntents - A function that handles the summarization of chatbot conversation intents.
 * - SummarizeChatbotConversationIntentsInput - The input type for the summarizeChatbotConversationIntents function.
 * - SummarizeChatbotConversationIntentsOutput - The return type for the summarizeChatbotConversationIntents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeChatbotConversationIntentsInputSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string(),
    })
  ).describe('The messages in the chatbot conversation.'),
});
export type SummarizeChatbotConversationIntentsInput = z.infer<typeof SummarizeChatbotConversationIntentsInputSchema>;

const SummarizeChatbotConversationIntentsOutputSchema = z.object({
  intentSummary: z.string().describe('A summary of the intents expressed by the user in the conversation.'),
});
export type SummarizeChatbotConversationIntentsOutput = z.infer<typeof SummarizeChatbotConversationIntentsOutputSchema>;

export async function summarizeChatbotConversationIntents(input: SummarizeChatbotConversationIntentsInput): Promise<SummarizeChatbotConversationIntentsOutput> {
  return summarizeChatbotConversationIntentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeChatbotConversationIntentsPrompt',
  input: {schema: SummarizeChatbotConversationIntentsInputSchema},
  output: {schema: SummarizeChatbotConversationIntentsOutputSchema},
  prompt: `You are an AI assistant that summarizes user intents in a chatbot conversation.

  Given the following conversation, provide a concise summary of the user's intents. Focus on what the user is trying to achieve or understand.

  Do not include any personal data in the response.

  Conversation:
  {{#each messages}}
  {{role}}: {{content}}
  {{/each}}
  `,
});

const summarizeChatbotConversationIntentsFlow = ai.defineFlow(
  {
    name: 'summarizeChatbotConversationIntentsFlow',
    inputSchema: SummarizeChatbotConversationIntentsInputSchema,
    outputSchema: SummarizeChatbotConversationIntentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
