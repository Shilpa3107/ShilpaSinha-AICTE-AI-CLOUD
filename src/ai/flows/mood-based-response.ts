'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating empathetic responses based on the detected mood of the user's input.
 *
 * - moodBasedResponse - A function that accepts user input and returns an empathetic response.
 * - MoodBasedResponseInput - The input type for the moodBasedResponse function.
 * - MoodBasedResponseOutput - The return type for the moodBasedResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MoodBasedResponseInputSchema = z.object({
  userInput: z
    .string()
    .describe('The user input text from the chat interface.'),
});
export type MoodBasedResponseInput = z.infer<typeof MoodBasedResponseInputSchema>;

const MoodBasedResponseOutputSchema = z.object({
  mood: z.string().describe('The detected mood of the user input.'),
  response: z
    .string()
    .describe(
      'An empathetic and supportive response based on the detected mood.'
    ),
});
export type MoodBasedResponseOutput = z.infer<typeof MoodBasedResponseOutputSchema>;

export async function moodBasedResponse(input: MoodBasedResponseInput): Promise<MoodBasedResponseOutput> {
  return moodBasedResponseFlow(input);
}

const moodDetectionPrompt = ai.definePrompt({
  name: 'moodDetectionPrompt',
  input: {schema: MoodBasedResponseInputSchema},
  output: {schema: z.object({mood: z.string()})},
  prompt: `Analyze the sentiment of the following user input and determine the user's mood. Possible moods are: happy, sad, angry, anxious, neutral. Return only one of the specified moods.

User Input: {{{userInput}}}`,
});

const empatheticResponsePrompt = ai.definePrompt({
  name: 'empatheticResponsePrompt',
  input: {
    schema: z.object({
      mood: z.string(),
      userInput: z.string(),
    }),
  },
  output: {schema: z.object({response: z.string()})},
  prompt: `Based on the user's mood ({{{mood}}}) and their input ({{{userInput}}}), generate an empathetic and supportive response. Include positive affirmations and encouragement. If the mood is consistently negative, gently suggest seeking professional counseling.
  `,
});

const moodBasedResponseFlow = ai.defineFlow(
  {
    name: 'moodBasedResponseFlow',
    inputSchema: MoodBasedResponseInputSchema,
    outputSchema: MoodBasedResponseOutputSchema,
  },
  async input => {
    const moodResult = await moodDetectionPrompt(input);
    const mood = moodResult.output!.mood;

    const responseResult = await empatheticResponsePrompt({
      mood: mood,
      userInput: input.userInput,
    });

    return {
      mood: mood,
      response: responseResult.output!.response,
    };
  }
);
