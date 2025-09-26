'use client';

import { useState } from 'react';
import { initialHabits } from '@/lib/data';
import type { Habit } from '@/lib/types';
import { isSameDay, startOfDay } from 'date-fns';
import Header from './Header';
import HabitList from './HabitList';
import { DetailsPane } from './DetailsPane';
import { AnimatePresence } from 'framer-motion';

export function Dashboard() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(
    initialHabits[0]?.id ?? null
  );

  const handleToggleHabit = (habitId: string, date: Date) => {
    setHabits((prevHabits) =>
      prevHabits.map((habit) => {
        if (habit.id === habitId) {
          const completions = habit.completions;
          const today = startOfDay(date);
          const completionIndex = completions.findIndex((compDate) =>
            isSameDay(compDate, today)
          );

          if (completionIndex > -1) {
            // Remove completion
            const newCompletions = [...completions];
            newCompletions.splice(completionIndex, 1);
            return { ...habit, completions: newCompletions };
          } else {
            // Add completion
            return { ...habit, completions: [...completions, today] };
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
      <main className="flex flex-1 overflow-hidden">
        <div className="w-full max-w-md border-r border-border/50 p-4 lg:p-6">
          <HabitList
            habits={habits}
            selectedHabitId={selectedHabitId}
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
                  <h2 className="text-xl font-semibold">Welcome to Habitual</h2>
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
