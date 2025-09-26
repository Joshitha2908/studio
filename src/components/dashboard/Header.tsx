import { Leaf } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex h-16 items-center border-b border-border/50 px-4 lg:px-6">
      <div className="flex items-center gap-2">
        <Leaf className="h-6 w-6 text-primary" />
        <h1 className="font-headline text-xl font-bold tracking-tight text-foreground">
          Habitual
        </h1>
      </div>
    </header>
  );
}
