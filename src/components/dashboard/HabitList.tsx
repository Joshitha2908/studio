import type { Habit } from '@/lib/types';
import HabitCard from './HabitCard';
import { AddHabitDialog } from './AddHabitDialog';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

interface HabitListProps {
  habits: Habit[];
  selectedHabitId: string | null;
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  onSelectHabit: (id: string) => void;
  onToggleHabit: (id: string, date: Date) => void;
  onAddHabit: (newHabit: Omit<Habit, 'id' | 'completions'>) => void;
}

export default function HabitList({
  habits,
  selectedHabitId,
  selectedDate,
  onDateChange,
  onSelectHabit,
  onToggleHabit,
  onAddHabit,
}: HabitListProps) {
  return (
    <div className="flex flex-1 flex-col space-y-3 overflow-hidden">
      <div className="flex items-center justify-between px-2">
        <h2 className="font-headline text-lg font-semibold tracking-tight">
          Today's Habits
        </h2>
        <AddHabitDialog onAddHabit={onAddHabit} />
      </div>
      <div className="px-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={'outline'}
              className={cn(
                'w-full justify-start text-left font-normal',
                !selectedDate && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {selectedDate ? format(selectedDate, 'PPP') : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && onDateChange(date)}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      <ScrollArea className="flex-1 pr-2">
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
              onToggle={() => onToggleHabit(habit.id, selectedDate)}
              selectedDate={selectedDate}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
