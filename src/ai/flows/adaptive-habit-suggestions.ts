'use server';

/**
 * @fileOverview A flow that suggests strategic adjustments when habit consistency drops below 70%.
 *
 * - adaptiveHabitSuggestions - A function that suggests strategic adjustments for habit improvement.
 * - AdaptiveHabitSuggestionsInput - The input type for the adaptiveHabitSuggestions function.
 * - AdaptiveHabitSuggestionsOutput - The return type for the adaptiveHabitSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveHabitSuggestionsInputSchema = z.object({
  habitName: z.string().describe('The name of the habit being tracked.'),
  consistencyPercentage: z
    .number()
    .describe(
      'The current consistency percentage of the habit (0-100), representing how often the habit has been completed.'
    ),
  trackingMethod: z
    .enum(['streak', 'checkbox', 'calendar'])
    .describe('The method used to track the habit.'),
  motivationStrategies: z
    .array(z.string())
    .describe(
      'An array of the user current motivation strategies for the habit.'
    ),
});
export type AdaptiveHabitSuggestionsInput = z.infer<
  typeof AdaptiveHabitSuggestionsInputSchema
>;

const AdaptiveHabitSuggestionsOutputSchema = z.object({
  suggestion: z
    .string()
    .describe(
      'A strategic suggestion for improving habit consistency, tailored to the habit, consistency percentage, and tracking method.'
    ),
});
export type AdaptiveHabitSuggestionsOutput = z.infer<
  typeof AdaptiveHabitSuggestionsOutputSchema
>;

export async function adaptiveHabitSuggestions(
  input: AdaptiveHabitSuggestionsInput
): Promise<AdaptiveHabitSuggestionsOutput> {
  return adaptiveHabitSuggestionsFlow(input);
}

const adaptiveHabitSuggestionsPrompt = ai.definePrompt({
  name: 'adaptiveHabitSuggestionsPrompt',
  input: {schema: AdaptiveHabitSuggestionsInputSchema},
  output: {schema: AdaptiveHabitSuggestionsOutputSchema},
  prompt: `You are an expert behavioral design consultant specializing in habit formation technologies. You provide personalized, strategic suggestions for users struggling with habit consistency.

  Based on the following information, provide a single, actionable suggestion to help the user improve their habit consistency. Be specific and consider the tracking method and current motivation strategies when formulating your suggestion. Keep the suggestion concise and easy to implement. Use the provided motivation strategies to create a new suggestion:

  Habit: {{habitName}}
  Consistency: {{consistencyPercentage}}%
  Tracking Method: {{trackingMethod}}
  Current Motivation Strategies: {{#each motivationStrategies}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Suggestion:
`,
});

const adaptiveHabitSuggestionsFlow = ai.defineFlow(
  {
    name: 'adaptiveHabitSuggestionsFlow',
    inputSchema: AdaptiveHabitSuggestionsInputSchema,
    outputSchema: AdaptiveHabitSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await adaptiveHabitSuggestionsPrompt(input);
    return output!;
  }
);
