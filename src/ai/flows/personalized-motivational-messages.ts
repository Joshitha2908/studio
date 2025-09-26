// src/ai/flows/personalized-motivational-messages.ts
'use server';

/**
 * @fileOverview Generates personalized motivational messages based on user's habit tracking data.
 *
 * - generateMotivationalMessage - A function that generates a motivational message based on habit data.
 * - MotivationalMessageInput - The input type for the generateMotivationalMessage function.
 * - MotivationalMessageOutput - The return type for the generateMotivationalMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotivationalMessageInputSchema = z.object({
  habitName: z.string().describe('The name of the habit.'),
  consistency: z.number().describe('The consistency percentage of the habit (0-100).'),
  streak: z.number().describe('The current streak of the habit.'),
  missedDays: z.number().describe('The number of consecutive days the habit was missed.'),
});
export type MotivationalMessageInput = z.infer<typeof MotivationalMessageInputSchema>;

const MotivationalMessageOutputSchema = z.object({
  message: z.string().describe('The personalized motivational message.'),
});
export type MotivationalMessageOutput = z.infer<typeof MotivationalMessageOutputSchema>;

export async function generateMotivationalMessage(input: MotivationalMessageInput): Promise<MotivationalMessageOutput> {
  return motivationalMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'motivationalMessagePrompt',
  input: {schema: MotivationalMessageInputSchema},
  output: {schema: MotivationalMessageOutputSchema},
  prompt: `You are a motivational coach. Generate a personalized motivational message based on the following habit data:

Habit Name: {{habitName}}
Consistency: {{consistency}}%
Streak: {{streak}}
Missed Days: {{missedDays}}

Consider these motivational principles:
- "Small steps every day lead to big results"
- "Don't break the chain — keep your streak alive"
- "You're just one habit away from a better version of yourself"
- "Discipline beats motivation — do it anyway"
- "One day or day one. You decide"
- "Future you will thank present you"
- "Win the day — check off your habit now"
- "Consistency creates confidence"
- "Progress, not perfection"
- "A little progress each day adds up to big change"
`,
});

const motivationalMessageFlow = ai.defineFlow(
  {
    name: 'motivationalMessageFlow',
    inputSchema: MotivationalMessageInputSchema,
    outputSchema: MotivationalMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
