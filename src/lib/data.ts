import {
  BrainCircuit,
  Dumbbell,
  Bike,
  BookOpen,
  GlassWater,
  Code,
  Leaf,
} from 'lucide-react';
import { subDays, startOfDay } from 'date-fns';
import type { Habit } from './types';

const today = startOfDay(new Date());

const generateCompletions = (pattern: ('x' | '-')[]) => {
  const completions: Date[] = [];
  pattern.forEach((day, index) => {
    if (day === 'x') {
      completions.push(subDays(today, index));
    }
  });
  return completions.reverse();
};

export const initialHabits: Habit[] = [
  {
    id: 'learn-skill',
    name: 'Learning a new skill',
    description: '15 minutes of course work',
    icon: BrainCircuit,
    reminderTime: '09:00',
    completions: generateCompletions([
      'x', 'x', '-', 'x', 'x', 'x', '-', 'x', 'x', 'x', 'x', 'x', 'x', '-', 'x', 'x', 'x', 'x',
    ]),
  },
  {
    id: 'gym-workouts',
    name: 'Gym workouts',
    description: 'Strength training session',
    icon: Dumbbell,
    reminderTime: '18:00',
    // High consistency (>90%) and long streak (>30) to trigger expansion
    completions: Array.from({ length: 35 }, (_, i) => i)
      .map((i) => (i % 8 === 0 ? '-' : 'x'))
      .slice(0, 32)
      .concat(['x', 'x', 'x'])
      .map((val, index) => (val === 'x' ? subDays(today, 34 - index) : null))
      .filter((d): d is Date => d !== null),
  },
  {
    id: 'daily-exercise',
    name: 'Daily exercise',
    description: '30-minute walk or run',
    icon: Bike,
    completions: generateCompletions([
      'x', 'x', 'x', 'x', 'x', '-', '-', 'x', 'x', 'x', '-', 'x', 'x', 'x', 'x', 'x',
    ]),
  },
  {
    id: 'meditation',
    name: '10-minute meditation',
    description: 'Mindfulness practice',
    icon: Leaf,
    reminderTime: '07:00',
    completions: generateCompletions([
      'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x',
    ]),
  },
  {
    id: 'reading',
    name: 'Reading 20 pages',
    description: 'Expand your knowledge',
    icon: BookOpen,
    reminderTime: '21:00',
    // Low consistency (<70%) to trigger adaptive feedback
    completions: generateCompletions([
      'x', '-', 'x', '-', '-', 'x', 'x', '-', 'x', '-', '-', 'x', '-', 'x', 'x', '-', '-', 'x', '-', 'x', '-', 'x',
    ]),
  },
  {
    id: 'hydration',
    name: 'Drinking 8 glasses of water',
    description: 'Stay hydrated',
    icon: GlassWater,
    completions: generateCompletions(
      Array(40).fill('x')
    ),
  },
  {
    id: 'coding-practice',
    name: 'Coding practice',
    description: 'Work on a side project',
    icon: Code,
    // Missed 3+ consecutive days to trigger re-engagement
    completions: generateCompletions([
      '-', '-', '-', 'x', 'x', 'x', 'x', '-', '-', '-', 'x', 'x', 'x', 'x', 'x', '-', '-', '-',
    ]),
  },
];
