import type { LucideIcon } from 'lucide-react';

export interface Habit {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  completions: Date[];
  reminderTime?: string;
  imageUrl?: string;
}
