import type { Habit } from '@/lib/types';
import HabitCard from './HabitCard';

interface HabitListProps {
  habits: Habit[];
  selectedHabitId: string | null;
  onSelectHabit: (id: string) => void;
  onToggleHabit: (id: string, date: Date) => void;
}

export default function HabitList({
  habits,
  selectedHabitId,
  onSelectHabit,
  onToggleHabit,
}: HabitListProps) {
  return (
    <div className="space-y-3">
      <h2 className="px-2 font-headline text-lg font-semibold tracking-tight">
        Today's Habits
      </h2>
      <div className="space-y-2">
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
