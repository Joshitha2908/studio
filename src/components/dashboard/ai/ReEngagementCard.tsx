'use client';
import { useEffect, useState } from 'react';
import { HandHeart } from 'lucide-react';
import { generateReEngagementPrompt } from '@/ai/flows/re-engagement-prompts';
import { AiCard } from './AiCard';

interface ReEngagementCardProps {
  habitName: string;
}

export function ReEngagementCard({ habitName }: ReEngagementCardProps) {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getPrompt() {
      setIsLoading(true);
      try {
        const result = await generateReEngagementPrompt({
          habitName,
          userName: 'there', // A generic username
        });
        setMessage(result.message);
      } catch (error) {
        console.error('Failed to generate re-engagement prompt:', error);
        setMessage(
          "It looks like it's been a few days. Don't worry, every new day is a chance to start fresh!"
        );
      } finally {
        setIsLoading(false);
      }
    }
    getPrompt();
  }, [habitName]);

  return (
    <AiCard icon={HandHeart} title="A Friendly Nudge" isLoading={isLoading}>
      <p>{message}</p>
    </AiCard>
  );
}
