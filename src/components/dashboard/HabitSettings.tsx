
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import type { Habit } from '@/lib/types';
import { BellRing } from 'lucide-react';

const FormSchema = z.object({
  reminderTime: z.string().optional(),
});

interface HabitSettingsProps {
  habit: Habit;
  onHabitUpdate: (updatedHabit: Habit) => void;
}

export default function HabitSettings({
  habit,
  onHabitUpdate,
}: HabitSettingsProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      reminderTime: habit.reminderTime || '',
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    onHabitUpdate({ ...habit, reminderTime: data.reminderTime });
    toast({
      title: 'Settings saved!',
      description: 'Your habit reminder has been updated.',
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BellRing className="h-5 w-5 text-primary" />
          <span>Reminder Settings</span>
        </CardTitle>
        <CardDescription>
          Set a time to be reminded about this habit.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="reminderTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reminder Time</FormLabel>
                  <FormControl>
                    <Input type="time" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Save Settings</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
