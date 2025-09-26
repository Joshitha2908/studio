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
import placeholderImages from './placeholder-images.json';

const getImageForHabit = (habitId: string) => {
  return placeholderImages.placeholderImages.find(p => p.habitId === habitId)?.src;
}

export const initialHabits: Habit[] = [
  {
    id: 'habit-1',
    name: 'Drinking 8 glasses of water',
    description: 'Stay hydrated throughout the day.',
    icon: GlassWater,
    completions: [],
    imageUrl: getImageForHabit('habit-1'),
  },
  {
    id: 'habit-2',
    name: 'Learning a new skill',
    description: 'Dedicate time to learn something new.',
    icon: BrainCircuit,
    completions: [],
    imageUrl: getImageForHabit('habit-2'),
  },
  {
    id: 'habit-3',
    name: 'Gym workouts',
    description: 'Hit the gym for a structured workout.',
    icon: Dumbbell,
    completions: [],
    imageUrl: getImageForHabit('habit-3'),
  },
  {
    id: 'habit-4',
    name: 'Daily exercise',
    description: 'Get your body moving every day.',
    icon: Bike,
    completions: [],
    imageUrl: getImageForHabit('habit-4'),
  },
  {
    id: 'habit-5',
    name: '10-minute meditation',
    description: 'Clear your mind and find focus.',
    icon: Leaf,
    completions: [],
    imageUrl: getImageForHabit('habit-5'),
  },
  {
    id: 'habit-6',
    name: 'Reading 20 pages',
    description: 'Expand your knowledge through reading.',
    icon: BookOpen,
    completions: [],
    imageUrl: getImageForHabit('habit-6'),
  },
  {
    id: 'habit-7',
    name: 'Coding practice',
    description: 'Hone your programming skills.',
    icon: Code,
    completions: [],
    imageUrl: getImageForHabit('habit-7'),
  },
];
