import {
  BrainCircuit,
  Dumbbell,
  Bike,
  BookOpen,
  GlassWater,
  Code,
  Leaf,
} from 'lucide-react';
import type { Habit } from './types';

export const initialHabits: Habit[] = [
  {
    id: 'habit-1',
    name: 'Drinking 8 glasses of water',
    description: 'Stay hydrated throughout the day.',
    icon: GlassWater,
    completions: [],
  },
  {
    id: 'habit-2',
    name: 'Learning a new skill',
    description: 'Dedicate time to learn something new.',
    icon: BrainCircuit,
    completions: [],
  },
  {
    id: 'habit-3',
    name: 'Gym workouts',
    description: 'Hit the gym for a structured workout.',
    icon: Dumbbell,
    completions: [],
  },
  {
    id: 'habit-4',
    name: 'Daily exercise',
    description: 'Get your body moving every day.',
    icon: Bike,
    completions: [],
  },
  {
    id: 'habit-5',
    name: '10-minute meditation',
    description: 'Clear your mind and find focus.',
    icon: Leaf,
    completions: [],
  },
  {
    id: 'habit-6',
    name: 'Reading 20 pages',
    description: 'Expand your knowledge through reading.',
    icon: BookOpen,
    completions: [],
  },
  {
    id: 'habit-7',
    name: 'Coding practice',
    description: 'Hone your programming skills.',
    icon: Code,
    completions: [],
  },
];
