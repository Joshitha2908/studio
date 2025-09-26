'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { habitExpansionRecommendations } from '@/ai/flows/habit-expansion-recommendations';
import { AiCard } from './AiCard';

interface HabitExpansionCardProps {
  habitName: string;
  consistency: number;
}

export function HabitExpansionCard({
  habitName,
  consistency,
}: HabitExpansionCardProps) {
  const [recommendation, setRecommendation] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getRecommendation() {
      setIsLoading(true);
      try {
        const result = await habitExpansionRecommendations({
          habit: habitName,
          consistency,
        });
        setRecommendation(result.recommendation);
      } catch (error) {
        console.error('Failed to generate habit expansion recommendation:', error);
        setRecommendation(
          'You are doing great! Consider increasing the difficulty or frequency of this habit.'
        );
      } finally {
        setIsLoading(false);
      }
    }
    getRecommendation();
  }, [habitName, consistency]);

  return (
    <AiCard icon={ArrowUpRight} title="Level Up!" isLoading={isLoading}>
      <p>{recommendation}</p>
    </AiCard>
  );
}
