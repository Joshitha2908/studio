'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import type { Habit } from '@/lib/types';

interface CalendarHeatmapProps {
  habit: Habit;
}

export default function CalendarHeatmap({ habit }: CalendarHeatmapProps) {
  const [month, setMonth] = useState(new Date());

  return (
    <Card>
      <CardHeader>
        <CardTitle>Completion Calendar</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Calendar
          month={month}
          onMonthChange={setMonth}
          modifiers={{ completed: habit.completions }}
          modifiersClassNames={{
            completed:
              'bg-primary/80 text-primary-foreground rounded-md',
          }}
          className="p-0"
        />
      </CardContent>
    </Card>
  );
}
