import { motion } from 'framer-motion';
import type { Habit } from '@/lib/types';
import CalendarHeatmap from './CalendarHeatmap';
import { AiInsights } from './ai/AiInsights';
import HabitSettings from './HabitSettings';
import WeeklySummaryChart from './WeeklySummaryChart';

interface DetailsPaneProps {
  habit: Habit;
  onHabitUpdate: (updatedHabit: Habit) => void;
}

export function DetailsPane({ habit, onHabitUpdate }: DetailsPaneProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h2 className="font-headline text-2xl font-bold tracking-tight">
          {habit.name}
        </h2>
        <p className="text-muted-foreground">{habit.description}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CalendarHeatmap habit={habit} />
        <WeeklySummaryChart habit={habit} />
      </div>

      <HabitSettings habit={habit} onHabitUpdate={onHabitUpdate} />

      <AiInsights habit={habit} />
    </motion.div>
  );
}
