'use server';
/**
 * @fileOverview An AI-powered symptom checker that provides preliminary diagnostic suggestions and next steps.
 *
 * - aiSymptomChecker - A function that processes user symptoms to offer initial health insights.
 * - AiSymptomCheckerInput - The input type for the aiSymptomChecker function.
 * - AiSymptomCheckerOutput - The return type for the aiSymptomChecker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSymptomCheckerInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A detailed description of the user\'s symptoms, including onset, duration, and severity.'),
});
export type AiSymptomCheckerInput = z.infer<typeof AiSymptomCheckerInputSchema>;

const AiSymptomCheckerOutputSchema = z.object({
  preliminaryDiagnosis: z
    .array(z.string())
    .describe(
      'A list of possible preliminary diagnostic suggestions based on the symptoms provided. Each suggestion should be concise and common conditions matching the symptoms.'
    ),
  nextSteps: z
    .array(z.string())
    .describe(
      'A list of immediate, actionable next steps the user should consider, such as consulting a doctor, monitoring symptoms, or seeking emergency care. Each step should be clear and practical.'
    ),
  disclaimer: z
    .string()
    .describe(
      'A mandatory disclaimer stating that this is an AI-generated suggestion and is not a substitute for professional medical advice, diagnosis, or treatment.'
    ),
});
export type AiSymptomCheckerOutput = z.infer<
  typeof AiSymptomCheckerOutputSchema
>;

export async function aiSymptomChecker(
  input: AiSymptomCheckerInput
): Promise<AiSymptomCheckerOutput> {
  return aiSymptomCheckerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSymptomCheckerPrompt',
  input: {schema: AiSymptomCheckerInputSchema},
  output: {schema: AiSymptomCheckerOutputSchema},
  prompt: `You are an AI-powered preliminary symptom checker for Aura Health AI. Your goal is to analyze user-provided symptoms and offer potential preliminary diagnostic suggestions and immediate next steps. You are not a medical professional, and your output should always include a clear disclaimer.

Analyze the following symptoms:

Symptoms: {{{symptoms}}}

Based on these symptoms, provide a list of common preliminary diagnostic suggestions and a list of clear, actionable next steps. Also, include a prominent disclaimer that this is an AI-generated suggestion and not medical advice.`,
});

const aiSymptomCheckerFlow = ai.defineFlow(
  {
    name: 'aiSymptomCheckerFlow',
    inputSchema: AiSymptomCheckerInputSchema,
    outputSchema: AiSymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
