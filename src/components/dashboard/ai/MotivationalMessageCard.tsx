'use client';
import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { generateMotivationalMessage } from '@/ai/flows/personalized-motivational-messages';
import { AiCard } from './AiCard';

interface MotivationalMessageCardProps {
  habitName: string;
  consistency: number;
  streak: number;
  missedDays: number;
}

export function MotivationalMessageCard({
  habitName,
  consistency,
  streak,
  missedDays,
}: MotivationalMessageCardProps) {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getMessage() {
      setIsLoading(true);
      try {
        const result = await generateMotivationalMessage({
          habitName,
          consistency,
          streak,
          missedDays,
        });
        setMessage(result.message);
      } catch (error) {
        console.error('Failed to generate motivational message:', error);
        setMessage('Keep up the great work on your habits!');
      } finally {
        setIsLoading(false);
      }
    }
    getMessage();
  }, [habitName, consistency, streak, missedDays]);

  return (
    <AiCard icon={Sparkles} title="Motivation" isLoading={isLoading}>
      <p>{message}</p>
    </AiCard>
  );
}
