'use client';

import { motion } from 'framer-motion';
import { AlarmClock, Flame, Check } from 'lucide-react';
import type { Habit } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  calculateCurrentStreak,
  isHabitCompletedOnDate,
} from '@/lib/habit-utils';
import { format } from 'date-fns';

interface HabitCardProps {
  habit: Habit;
  isSelected: boolean;
  onSelect: () => void;
  onToggle: () => void;
  selectedDate: Date;
}

function formatReminderTime(timeString: string): string {
  if (!timeString) return '';
  const [hours, minutes] = timeString.split(':');
  const date = new Date();
  date.setHours(parseInt(hours), parseInt(minutes));
  return format(date, 'p');
}

export default function HabitCard({
  habit,
  isSelected,
  onSelect,
  onToggle,
  selectedDate,
}: HabitCardProps) {
  const isCompleted = isHabitCompletedOnDate(habit, selectedDate);
  const streak = calculateCurrentStreak(habit);

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 600, damping: 30 }}
    >
      <Card
        onClick={onSelect}
        className={cn(
          'cursor-pointer p-4 transition-all duration-200 ease-in-out',
          isSelected
            ? 'border-primary bg-primary/10 shadow-md'
            : 'hover:bg-card hover:shadow-sm'
        )}
      >
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ scale: isCompleted ? 1.2 : 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <Button
              variant={isCompleted ? 'default' : 'outline'}
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                onToggle();
              }}
              className={cn(
                'h-8 w-8 rounded-full',
                isCompleted && 'bg-green-500 hover:bg-green-600'
              )}
              aria-label={`Mark ${habit.name} as completed`}
            >
              <Check className="h-4 w-4" />
            </Button>
          </motion.div>

          <div className="flex-1" onClick={onSelect}>
            <p
              className={cn(
                'font-semibold',
                isCompleted && 'text-muted-foreground line-through'
              )}
            >
              {habit.name}
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {habit.reminderTime && (
                <div className="flex items-center gap-1">
                  <AlarmClock className="h-4 w-4" />
                  <span>{formatReminderTime(habit.reminderTime)}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Flame
              className={cn(
                'h-5 w-5',
                streak > 0 ? 'text-amber-500' : 'text-muted-foreground'
              )}
            />
            <span
              className={cn(
                'text-sm font-medium',
                streak > 0 ? 'text-amber-600' : 'text-muted-foreground'
              )}
            >
              {streak}
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
