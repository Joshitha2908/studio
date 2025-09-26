import { Habit } from './types';
import { differenceInCalendarDays, isSameDay, startOfDay, subDays, isBefore } from 'date-fns';

export const isHabitCompletedToday = (habit: Habit, date: Date = new Date()): boolean => {
  return habit.completions.some(completionDate => isSameDay(completionDate, date));
};

export const calculateCurrentStreak = (habit: Habit): number => {
    const sortedCompletions = [...habit.completions].sort((a, b) => b.getTime() - a.getTime());
    const today = startOfDay(new Date());

    if (sortedCompletions.length === 0) {
        return 0;
    }

    const lastCompletion = startOfDay(sortedCompletions[0]);
    const daysSinceLastCompletion = differenceInCalendarDays(today, lastCompletion);

    // If a reminder is set for today and the time has passed without completion, the streak is 0.
    if (habit.reminderTime) {
        const [hours, minutes] = habit.reminderTime.split(':').map(Number);
        const reminderDateTime = new Date();
        reminderDateTime.setHours(hours, minutes, 0, 0);

        if (isBefore(reminderDateTime, new Date()) && !isHabitCompletedToday(habit)) {
             if (daysSinceLastCompletion >= 1) {
                return 0;
             }
        }
    }
    
    // If the last completion was more than a day ago, streak is broken.
    if (daysSinceLastCompletion > 1) {
        return 0;
    }
    
    // If completed today or yesterday, calculate the streak.
    let streak = 0;
    if (daysSinceLastCompletion <= 1) {
        streak = 1;
        if (sortedCompletions.length > 1) {
            for (let i = 0; i < sortedCompletions.length - 1; i++) {
                const current = startOfDay(sortedCompletions[i]);
                const previous = startOfDay(sortedCompletions[i + 1]);
                if (differenceInCalendarDays(current, previous) === 1) {
                    streak++;
                } else {
                    break;
                }
            }
        }
    }

    // if the habit was not completed today, but was completed yesterday, the streak is still valid.
    // but the streak count should not include today.
    if (daysSinceLastCompletion === 1 && !isHabitCompletedToday(habit, today)) {
        // The loop already calculated the streak from yesterday backwards, which is correct.
    } else if (isHabitCompletedToday(habit, today) && daysSinceLastCompletion > 0) {
        // This case means it was completed today, but the last completion in the array was before today.
        // This can happen if completions are not perfectly sorted or a new one was just added.
        // We recalculate streak from today.
        streak = 1;
        let lastStreakDate = today;
        for (let i = 0; i < sortedCompletions.length; i++) {
            const completionDate = startOfDay(sortedCompletions[i]);
            if(isSameDay(completionDate, subDays(lastStreakDate, 1))) {
                streak++;
                lastStreakDate = completionDate;
            } else if (!isSameDay(completionDate, lastStreakDate)) {
                 // a gap in dates that is not the next consecutive day
                 // but also not the same day (for multiple completions in a day)
                 if(differenceInCalendarDays(lastStreakDate, completionDate) > 1) {
                    break;
                 }
            }
        }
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
