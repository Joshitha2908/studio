
'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { isHabitCompletedOnDate } from '@/lib/habit-utils';
import type { Habit } from '@/lib/types';
import { CheckCircle2 } from 'lucide-react';

interface DailyProgressProps {
  habits: Habit[];
  selectedDate: Date;
}

export default function DailyProgress({ habits, selectedDate }: DailyProgressProps) {
  const { completedCount, totalCount, percentage } = useMemo(() => {
    if (habits.length === 0) {
      return { completedCount: 0, totalCount: 0, percentage: 0 };
    }
    const completed = habits.filter((habit) =>
      isHabitCompletedOnDate(habit, selectedDate)
    );
    return {
      completedCount: completed.length,
      totalCount: habits.length,
      percentage: Math.round((completed.length / habits.length) * 100),
    };
  }, [habits, selectedDate]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          <span>Daily Progress</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Progress value={percentage} />
          <p className="text-sm text-muted-foreground text-center">
            {completedCount} of {totalCount} habits completed
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
