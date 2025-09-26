'use client';
import {
  calculateConsistency,
  calculateCurrentStreak,
  getConsecutiveMissedDays,
} from '@/lib/habit-utils';
import type { Habit } from '@/lib/types';
import { AdaptiveFeedbackCard } from './AdaptiveFeedbackCard';
import { HabitExpansionCard } from './HabitExpansionCard';
import { MotivationalMessageCard } from './MotivationalMessageCard';
import { ReEngagementCard } from './ReEngagementCard';

interface AiInsightsProps {
  habit: Habit;
}

export function AiInsights({ habit }: AiInsightsProps) {
  const consistency30Days = calculateConsistency(habit, 30);
  const streak = calculateCurrentStreak(habit);
  const missedDays = getConsecutiveMissedDays(habit);

  const showAdaptiveFeedback = consistency30Days < 70 && missedDays > 0;
  const showHabitExpansion = consistency30Days >= 90 && streak >= 30;
  const showReEngagement = missedDays >= 3;

  return (
    <div>
      <h3 className="mb-4 font-headline text-xl font-bold tracking-tight">
        Personalized Insights
      </h3>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {showReEngagement ? (
          <ReEngagementCard habitName={habit.name} />
        ) : showAdaptiveFeedback ? (
          <AdaptiveFeedbackCard
            habitName={habit.name}
            consistency={consistency30Days}
          />
        ) : showHabitExpansion ? (
          <HabitExpansionCard
            habitName={habit.name}
            consistency={consistency30Days}
          />
        ) : (
          <MotivationalMessageCard
            habitName={habit.name}
            consistency={consistency30Days}
            streak={streak}
            missedDays={missedDays}
          />
        )}
      </div>
    </div>
  );
}
