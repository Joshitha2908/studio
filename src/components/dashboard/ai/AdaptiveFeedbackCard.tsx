'use client';
import { useEffect, useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { adaptiveHabitSuggestions } from '@/ai/flows/adaptive-habit-suggestions';
import { AiCard } from './AiCard';

interface AdaptiveFeedbackCardProps {
  habitName: string;
  consistency: number;
}

export function AdaptiveFeedbackCard({
  habitName,
  consistency,
}: AdaptiveFeedbackCardProps) {
  const [suggestion, setSuggestion] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getSuggestion() {
      setIsLoading(true);
      try {
        const result = await adaptiveHabitSuggestions({
          habitName,
          consistencyPercentage: consistency,
          trackingMethod: 'checkbox', // Example value
          motivationStrategies: ['Small steps', 'Visual progress'], // Example value
        });
        setSuggestion(result.suggestion);
      } catch (error) {
        console.error('Failed to generate adaptive suggestion:', error);
        setSuggestion(
          'Struggling is part of the process. Try breaking the habit into a smaller, more manageable step.'
        );
      } finally {
        setIsLoading(false);
      }
    }
    getSuggestion();
  }, [habitName, consistency]);

  return (
    <AiCard icon={Lightbulb} title="A Fresh Idea" isLoading={isLoading}>
      <p>{suggestion}</p>
    </AiCard>
  );
}
