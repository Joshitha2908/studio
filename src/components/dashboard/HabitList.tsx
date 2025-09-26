import type { Habit } from '@/lib/types';
import HabitCard from './HabitCard';
import { AddHabitDialog } from './AddHabitDialog';

interface HabitListProps {
  habits: Habit[];
  selectedHabitId: string | null;
  onSelectHabit: (id: string) => void;
  onToggleHabit: (id: string, date: Date) => void;
  onAddHabit: (newHabit: Omit<Habit, 'id' | 'completions'>) => void;
}

export default function HabitList({
  habits,
  selectedHabitId,
  onSelectHabit,
  onToggleHabit,
  onAddHabit,
}: HabitListProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-2">
        <h2 className="font-headline text-lg font-semibold tracking-tight">
          Today's Habits
        </h2>
        <AddHabitDialog onAddHabit={onAddHabit} />
      </div>
      <div className="space-y-2">
        {habits.length === 0 && (
          <div className="p-4 text-center text-sm text-muted-foreground">
            No habits yet. Add one to get started!
          </div>
        )}
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            isSelected={selectedHabitId === habit.id}
            onSelect={() => onSelectHabit(habit.id)}
            onToggle={() => onToggleHabit(habit.id, new Date())}
          />
        ))}
      </div>
    </div>
  );
}
