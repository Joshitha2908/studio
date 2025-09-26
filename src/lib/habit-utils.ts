import { Habit } from './types';
import { differenceInCalendarDays, isSameDay, startOfDay, subDays } from 'date-fns';

export const isHabitCompletedToday = (habit: Habit, date: Date = new Date()): boolean => {
  return habit.completions.some(completionDate => isSameDay(completionDate, date));
};

export const calculateCurrentStreak = (habit: Habit): number => {
  let streak = 0;
  const sortedCompletions = [...habit.completions].sort((a, b) => b.getTime() - a.getTime());
  const today = startOfDay(new Date());

  if (sortedCompletions.length === 0) {
    return 0;
  }

  // Check if the habit was completed today or yesterday
  const lastCompletion = startOfDay(sortedCompletions[0]);
  const daysSinceLastCompletion = differenceInCalendarDays(today, lastCompletion);

  if (daysSinceLastCompletion > 1) {
    return 0;
  }

  if (daysSinceLastCompletion <= 1) {
    streak = 1;
    for (let i = 1; i < sortedCompletions.length; i++) {
      const current = startOfDay(sortedCompletions[i-1]);
      const previous = startOfDay(sortedCompletions[i]);
      if (differenceInCalendarDays(current, previous) === 1) {
        streak++;
      } else {
        break;
      }
    }
  }
  
  // If last completion was yesterday and not today, streak should still count.
  // The loop calculates based on contiguous days from the last completion.
  // If today is not a completion, but yesterday was, we need to adjust.
  const completedToday = sortedCompletions.some(d => isSameDay(d, today));
  if (!completedToday && daysSinceLastCompletion === 1) {
    // If we are here, streak was calculated from yesterday backwards.
    // If not completed today, the streak is valid from yesterday.
  } else if (!completedToday && daysSinceLastCompletion > 1) {
    return 0;
  }
  
  return streak;
};

export const calculateConsistency = (habit: Habit, days: number): number => {
  const today = startOfDay(new Date());
  const startDate = subDays(today, days - 1);
  
  const completionsInPeriod = habit.completions.filter(
    (d) => d >= startDate && d <= today
  );
  
  return Math.round((completionsInPeriod.length / days) * 100);
};


export const getConsecutiveMissedDays = (habit: Habit): number => {
  const sortedCompletions = [...habit.completions].sort((a, b) => b.getTime() - a.getTime());
  const today = startOfDay(new Date());

  if (sortedCompletions.length === 0) {
    return differenceInCalendarDays(today, new Date(0)) > 0 ? 999 : 0; // A large number if never done
  }

  const lastCompletionDate = startOfDay(sortedCompletions[0]);
  const missedDays = differenceInCalendarDays(today, lastCompletionDate);

  return missedDays > 0 ? missedDays : 0;
};

export const getCompletionsForLastN_Days = (habit: Habit, days: number): { date: string; completed: number }[] => {
    const today = startOfDay(new Date());
    const data = [];

    for (let i = days - 1; i >= 0; i--) {
        const date = subDays(today, i);
        const completed = isHabitCompletedToday(habit, date) ? 1 : 0;
        data.push({
            date: date.toLocaleDateString('en-US', { weekday: 'short' }),
            completed
        });
    }

    return data;
}
