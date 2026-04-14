'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating basic, personalized health insights and general well-being recommendations based on user input.
 *
 * - getAiHealthInsights - A function that handles the generation of health insights and recommendations.
 * - AiHealthInsightsInput - The input type for the getAiHealthInsights function.
 * - AiHealthInsightsOutput - The return type for the getAiHealthInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiHealthInsightsInputSchema = z.object({
  symptomsOrQuestions: z
    .string()
    .describe("The user's latest input, which can be symptoms or health-related questions."),
  conversationHistory: z
    .array(z.string())
    .optional()
    .describe("An optional array of strings representing the previous turns in the conversation for context."),
});
export type AiHealthInsightsInput = z.infer<typeof AiHealthInsightsInputSchema>;

const AiHealthInsightsOutputSchema = z.object({
  healthInsights: z
    .string()
    .describe(
      'Basic, personalized health insights derived from the user\'s input and conversation history.'
    ),
  wellbeingRecommendations: z
    .string()
    .describe(
      'General well-being recommendations tailored to the user\'s input and context.'
    ),
});
export type AiHealthInsightsOutput = z.infer<typeof AiHealthInsightsOutputSchema>;

export async function getAiHealthInsights(
  input: AiHealthInsightsInput
): Promise<AiHealthInsightsOutput> {
  return aiHealthInsightsFlow(input);
}

const aiHealthInsightsPrompt = ai.definePrompt({
  name: 'aiHealthInsightsPrompt',
  input: {schema: AiHealthInsightsInputSchema},
  output: {schema: AiHealthInsightsOutputSchema},
  prompt: `You are an AI Health Assistant tasked with providing basic, personalized health insights and general well-being recommendations.

Analyze the user's current input and the provided conversation history to generate helpful and concise information.

Conversation History:
{{#if conversationHistory}}
{{#each conversationHistory}}
- {{{this}}}
{{/each}}
{{else}}
No prior conversation history.
{{/if}}

User's Current Input: {{{symptomsOrQuestions}}}

Based on the above, provide:
1.  **Health Insights**: Basic and personalized insights relevant to the user's symptoms or questions.
2.  **Well-being Recommendations**: General, actionable recommendations for well-being.`,
});

const aiHealthInsightsFlow = ai.defineFlow(
  {
    name: 'aiHealthInsightsFlow',
    inputSchema: AiHealthInsightsInputSchema,
    outputSchema: AiHealthInsightsOutputSchema,
  },
  async input => {
    const {output} = await aiHealthInsightsPrompt(input);
    return output!;
  }
);
