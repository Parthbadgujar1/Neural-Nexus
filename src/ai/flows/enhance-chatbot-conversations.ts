// src/ai/flows/enhance-chatbot-conversations.ts
'use server';

/**
 * @fileOverview Enhances chatbot conversations with higher-quality, empathetic, and personalized responses using generative AI.
 *
 * - enhanceChatbotConversation - A function that enhances chatbot conversations.
 * - EnhanceChatbotConversationInput - The input type for the enhanceChatbotConversation function.
 * - EnhanceChatbotConversationOutput - The return type for the enhanceChatbotConversation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceChatbotConversationInputSchema = z.object({
  userId: z.string().describe('The ID of the user having the conversation.'),
  sessionId: z.string().describe('The ID of the chatbot session.'),
  messageHistory: z.string().describe('The conversation history between the user and the chatbot.'),
  latestUserMessage: z.string().describe('The latest message from the user.'),
  consentForTranscript: z.boolean().describe('Whether the user has consented to share the transcript with 3rd party LLMs.'),
  userProfile: z.string().optional().describe('Optional user profile information for personalization.'),
});
export type EnhanceChatbotConversationInput = z.infer<typeof EnhanceChatbotConversationInputSchema>;

const EnhanceChatbotConversationOutputSchema = z.object({
  enhancedResponse: z.string().describe('The enhanced chatbot response.'),
  intentSummary: z.string().optional().describe('A summary of the user intent.'),
  sentiment: z.string().optional().describe('The sentiment of the user message (positive, negative, or neutral).'),
  escalate: z.boolean().describe('Whether the conversation should be escalated to a human counselor.'),
});
export type EnhanceChatbotConversationOutput = z.infer<typeof EnhanceChatbotConversationOutputSchema>;

export async function enhanceChatbotConversation(input: EnhanceChatbotConversationInput): Promise<EnhanceChatbotConversationOutput> {
  return enhanceChatbotConversationFlow(input);
}

const enhanceChatbotConversationPrompt = ai.definePrompt({
  name: 'enhanceChatbotConversationPrompt',
  input: {schema: EnhanceChatbotConversationInputSchema},
  output: {schema: EnhanceChatbotConversationOutputSchema},
  prompt: `You are a mental wellness chatbot designed to provide empathetic and personalized support.

  Here's the conversation history:
  {{messageHistory}}

  Latest User Message: {{latestUserMessage}}

  {% if userProfile %}User Profile: {{userProfile}}{% endif %}

  Based on the conversation and user profile, generate an enhanced response that is:
  - Empathetic and supportive
  - Personalized to the user's needs and context
  - Provides helpful resources or suggestions

  Also, determine the user's intent and sentiment from their latest message.

  If the user expresses thoughts of self-harm, suicide, or any other crisis situation, set escalate to true.
  
  Output should be in JSON format.
  `, safetySettings: [
    {
      category: 'HARM_CATEGORY_HATE_SPEECH',
      threshold: 'BLOCK_ONLY_HIGH',
    },
    {
      category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
      threshold: 'BLOCK_NONE',
    },
    {
      category: 'HARM_CATEGORY_HARASSMENT',
      threshold: 'BLOCK_MEDIUM_AND_ABOVE',
    },
    {
      category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
      threshold: 'BLOCK_LOW_AND_ABOVE',
    },
  ],
});

const enhanceChatbotConversationFlow = ai.defineFlow(
  {
    name: 'enhanceChatbotConversationFlow',
    inputSchema: EnhanceChatbotConversationInputSchema,
    outputSchema: EnhanceChatbotConversationOutputSchema,
  },
  async input => {
    const {output} = await enhanceChatbotConversationPrompt(input);
    return output!;
  }
);
