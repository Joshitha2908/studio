// src/ai/flows/re-engagement-prompts.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating re-engagement prompts for users who have missed their habits for three consecutive days.
 *
 * - `generateReEngagementPrompt` -  A function that generates a personalized re-engagement message.
 * - `ReEngagementPromptInput` - The input type for the `generateReEngagementPrompt` function.
 * - `ReEngagementPromptOutput` - The return type for the `generateReEngagementPrompt` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReEngagementPromptInputSchema = z.object({
  habitName: z.string().describe('The name of the habit the user is tracking.'),
  userName: z.string().describe('The name of the user.'),
});
export type ReEngagementPromptInput = z.infer<typeof ReEngagementPromptInputSchema>;

const ReEngagementPromptOutputSchema = z.object({
  message: z.string().describe('A supportive and encouraging re-engagement message for the user.'),
});
export type ReEngagementPromptOutput = z.infer<typeof ReEngagementPromptOutputSchema>;

export async function generateReEngagementPrompt(input: ReEngagementPromptInput): Promise<ReEngagementPromptOutput> {
  return reEngagementPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reEngagementPrompt',
  input: {schema: ReEngagementPromptInputSchema},
  output: {schema: ReEngagementPromptOutputSchema},
  prompt: `You are a supportive personal assistant. Generate a re-engagement message for {{userName}} who is trying to build the habit of {{habitName}}, but has missed it for the last three days. The message should be encouraging and help them get back on track. Use one of the following motivational quotes, but re-word it slightly to make it more personal and relevant:\n    *   "Small steps every day lead to big results"
    *   "Don't break the chain — keep your streak alive"
    *   "You're just one habit away from a better version of yourself"
    *   "Discipline beats motivation — do it anyway"
    *   "One day or day one. You decide"
    *   "Future you will thank present you"
    *   "Win the day — check off your habit now"
    *   "Consistency creates confidence"
    *   "Progress, not perfection"
    *   "A little progress each day adds up to big change"
    `,
});

const reEngagementPromptFlow = ai.defineFlow(
  {
    name: 'reEngagementPromptFlow',
    inputSchema: ReEngagementPromptInputSchema,
    outputSchema: ReEngagementPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
