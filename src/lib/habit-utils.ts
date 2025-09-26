import { Habit } from './types';
import { differenceInCalendarDays, isSameDay, startOfDay, subDays, isBefore } from 'date-fns';

export const isHabitCompletedOnDate = (habit: Habit, date: Date): boolean => {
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

        if (isBefore(reminderDateTime, new Date()) && !isHabitCompletedOnDate(habit, new Date())) {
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
        let lastStreakDate = startOfDay(new Date());

        //if it was not completed today, the streak should start from yesterday
        if(!isHabitCompletedOnDate(habit, lastStreakDate)){
            lastStreakDate = subDays(lastStreakDate, 1);
        }
        
        // Find the most recent completion to start counting from
        const mostRecentCompletion = sortedCompletions.find(c => isSameDay(c, lastStreakDate));
        if(!mostRecentCompletion){
            return 0;
        }

        streak = 1;
        
        let consecutive = true;
        let currentDate = lastStreakDate;
        
        //from the day before the last streak date, check for completions
        for (let i = 1; i < sortedCompletions.length + 1; i++) {
            const nextDayToCheck = subDays(currentDate, 1);
            const completionExists = sortedCompletions.some(c => isSameDay(c, nextDayToCheck));
            
            if(completionExists){
                streak++;
                currentDate = nextDayToCheck;
            } else {
                consecutive = false;
                break;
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
        const completed = isHabitCompletedOnDate(habit, date) ? 1 : 0;
        data.push({
            date: date.toLocaleDateString('en-US', { weekday: 'short' }),
            completed
        });
    }

    return data;
}

// Previous isHabitCompletedToday function is renamed to isHabitCompletedOnDate
// to be more specific. Let's keep a compatible one for other components
// if they haven't been updated yet.
export const isHabitCompletedToday = (habit: Habit, date: Date = new Date()): boolean => {
  return isHabitCompletedOnDate(habit, date);
};
