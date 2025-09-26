// src/ai/flows/habit-expansion-recommendations.ts
'use server';

/**
 * @fileOverview Recommends potential expansion or related habit development if a habit maintains 90%+ consistency for 30 days.
 *
 * - habitExpansionRecommendations - A function that suggests strategic adjustments when habit consistency drops below 70%.
 * - HabitExpansionRecommendationsInput - The input type for the habitExpansionRecommendations function.
 * - HabitExpansionRecommendationsOutput - The return type for the habitExpansionRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HabitExpansionRecommendationsInputSchema = z.object({
  habit: z.string().describe('The name of the habit.'),
  consistency: z.number().describe('The consistency of the habit over the past 30 days (0-100).'),
});
export type HabitExpansionRecommendationsInput = z.infer<typeof HabitExpansionRecommendationsInputSchema>;

const HabitExpansionRecommendationsOutputSchema = z.object({
  recommendation: z.string().describe('A recommendation for potential expansion or related habit development.'),
});
export type HabitExpansionRecommendationsOutput = z.infer<typeof HabitExpansionRecommendationsOutputSchema>;

export async function habitExpansionRecommendations(input: HabitExpansionRecommendationsInput): Promise<HabitExpansionRecommendationsOutput> {
  return habitExpansionRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'habitExpansionRecommendationsPrompt',
  input: {schema: HabitExpansionRecommendationsInputSchema},
  output: {schema: HabitExpansionRecommendationsOutputSchema},
  prompt: `You are a personal development assistant specializing in habit formation.

  Based on the user's habit and consistency, recommend a potential expansion or related habit development. Focus on skills, fitness, mindfulness, reading, hydration, and professional development.

  Habit: {{{habit}}}
  Consistency: {{{consistency}}}%

  Recommendation:`,
});

const habitExpansionRecommendationsFlow = ai.defineFlow(
  {
    name: 'habitExpansionRecommendationsFlow',
    inputSchema: HabitExpansionRecommendationsInputSchema,
    outputSchema: HabitExpansionRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
