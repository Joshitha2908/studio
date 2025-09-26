'use client';

import { useState, useEffect } from 'react';
import { initialHabits } from '@/lib/data';
import type { Habit } from '@/lib/types';
import { isSameDay, startOfDay } from 'date-fns';
import Header from './Header';
import HabitList from './HabitList';
import { DetailsPane } from './DetailsPane';
import { AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import DailyProgress from './DailyProgress';

export function Dashboard() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(startOfDay(new Date()));
  const router = useRouter();

  useEffect(() => {
    // In a real app, you'd check for a valid session
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      router.push('/login');
    }
  }, [router]);

  useEffect(() => {
    if (habits.length > 0 && !selectedHabitId) {
      setSelectedHabitId(habits[0].id);
    }
  }, [habits, selectedHabitId]);


  const handleToggleHabit = (habitId: string, date: Date) => {
    setHabits((prevHabits) =>
      prevHabits.map((habit) => {
        if (habit.id === habitId) {
          const completions = habit.completions;
          const dayToToggle = startOfDay(date);
          const completionIndex = completions.findIndex((compDate) =>
            isSameDay(compDate, dayToToggle)
          );

          if (completionIndex > -1) {
            // Remove completion
            const newCompletions = [...completions];
            newCompletions.splice(completionIndex, 1);
            return { ...habit, completions: newCompletions };
          } else {
            // Add completion
            return { ...habit, completions: [...completions, dayToToggle] };
          }
        }
        return habit;
      })
    );
  };

  const handleHabitUpdate = (updatedHabit: Habit) => {
    setHabits((prevHabits) =>
      prevHabits.map((habit) =>
        habit.id === updatedHabit.id ? updatedHabit : habit
      )
    );
  };

  const handleAddHabit = (newHabit: Omit<Habit, 'id' | 'completions'>) => {
    const habitWithId: Habit = {
      ...newHabit,
      id: `habit-${Date.now()}`,
      completions: [],
    };
    setHabits((prev) => [habitWithId, ...prev]);
    setSelectedHabitId(habitWithId.id);
  };

  const selectedHabit =
    habits.find((habit) => habit.id === selectedHabitId) ?? null;

  return (
    <div className="flex h-screen w-full flex-col bg-background text-foreground">
      <Header />
      <main className="grid flex-1 overflow-hidden md:grid-cols-[384px_1fr]">
        <div className="flex flex-col overflow-hidden border-r border-border/50 p-4 lg:p-6">
          <DailyProgress habits={habits} selectedDate={selectedDate} />
          <div className="my-4" />
          <HabitList
            habits={habits}
            selectedHabitId={selectedHabitId}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            onSelectHabit={setSelectedHabitId}
            onToggleHabit={handleToggleHabit}
            onAddHabit={handleAddHabit}
          />
        </div>
        <div className="flex-1 overflow-y-auto p-4 lg:p-6">
          <AnimatePresence mode="wait">
            {selectedHabit ? (
              <DetailsPane
                key={selectedHabit.id}
                habit={selectedHabit}
                onHabitUpdate={handleHabitUpdate}
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <h2 className="text-xl font-semibold">Welcome to Habitat</h2>
                  <p className="text-muted-foreground">
                    Select a habit to see its details or add a new one to begin.
                  </p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
