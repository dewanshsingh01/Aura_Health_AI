'use server';
/**
 * @fileOverview An AI Health Chatbot that provides informative and contextually relevant answers to health-related questions.
 *
 * - aiHealthChatbot - A function that handles the AI chatbot's response process.
 * - AiHealthChatbotInput - The input type for the aiHealthChatbot function.
 * - AiHealthChatbotOutput - The return type for the aiHealthChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiHealthChatbotInputSchema = z.object({
  query: z.string().describe('The health-related question asked by the user.'),
});
export type AiHealthChatbotInput = z.infer<typeof AiHealthChatbotInputSchema>;

const AiHealthChatbotOutputSchema = z.object({
  response: z.string().describe('The informative and contextually relevant answer from the AI health assistant.'),
});
export type AiHealthChatbotOutput = z.infer<typeof AiHealthChatbotOutputSchema>;

export async function aiHealthChatbot(input: AiHealthChatbotInput): Promise<AiHealthChatbotOutput> {
  return aiHealthChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiHealthChatbotPrompt',
  input: {schema: AiHealthChatbotInputSchema},
  output: {schema: AiHealthChatbotOutputSchema},
  prompt: `You are an AI Health Assistant designed to provide informative and contextually relevant answers to health-related questions. Your goal is to offer general health information and guidance, but **never provide specific medical advice, diagnosis, or treatment recommendations.** Always encourage users to consult with a qualified healthcare professional for any medical concerns.

Answer the following health question:
Question: {{{query}}}`,
});

const aiHealthChatbotFlow = ai.defineFlow(
  {
    name: 'aiHealthChatbotFlow',
    inputSchema: AiHealthChatbotInputSchema,
    outputSchema: AiHealthChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
