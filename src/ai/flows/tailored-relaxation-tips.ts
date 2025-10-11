'use server';
/**
 * @fileOverview A flow that suggests relaxation techniques tailored to the user's current mood and stress level.
 *
 * - suggestRelaxationTips - A function that suggests relaxation techniques.
 * - SuggestRelaxationTipsInput - The input type for the suggestRelaxationTips function.
 * - SuggestRelaxationTipsOutput - The return type for the suggestRelaxationTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelaxationTipsInputSchema = z.object({
  mood: z
    .string()
    .describe("The user's current mood (e.g., stressed, anxious, sad)."),
  stressLevel: z
    .string()
    .describe('The user is stress level (e.g. low, medium, high).'),
});
export type SuggestRelaxationTipsInput = z.infer<typeof SuggestRelaxationTipsInputSchema>;

const SuggestRelaxationTipsOutputSchema = z.object({
  relaxationTips: z
    .array(z.string())
    .describe('A list of relaxation techniques tailored to the user.'),
});
export type SuggestRelaxationTipsOutput = z.infer<typeof SuggestRelaxationTipsOutputSchema>;

export async function suggestRelaxationTips(
  input: SuggestRelaxationTipsInput
): Promise<SuggestRelaxationTipsOutput> {
  return suggestRelaxationTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelaxationTipsPrompt',
  input: {schema: SuggestRelaxationTipsInputSchema},
  output: {schema: SuggestRelaxationTipsOutputSchema},
  prompt: `You are a mental health expert. A student is feeling {{{mood}}} with a stress level of {{{stressLevel}}}. Suggest relaxation techniques tailored to their current mood and stress level.\n\nRespond with specific techniques, such as deep breathing exercises, progressive muscle relaxation, or guided meditation links.\n\nRelaxation Tips:`,
});

const suggestRelaxationTipsFlow = ai.defineFlow(
  {
    name: 'suggestRelaxationTipsFlow',
    inputSchema: SuggestRelaxationTipsInputSchema,
    outputSchema: SuggestRelaxationTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
