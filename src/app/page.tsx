'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function WelcomePage() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm overflow-hidden rounded-xl shadow-lg">
        <CardContent className="p-0 text-center">
          <div className="bg-primary/10 p-8">
            <Image
              src="https://picsum.photos/seed/meditation/600/400"
              alt="Woman meditating"
              width={300}
              height={200}
              data-ai-hint="meditation yoga"
              className="mx-auto rounded-lg"
            />
          </div>
          <div className="p-8">
            <h1 className="text-3xl font-bold text-primary">Habitat</h1>
            <p className="mb-8 mt-2 text-muted-foreground">
              Build habits and routines
            </p>
            <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90">
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
