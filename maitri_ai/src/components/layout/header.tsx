import { BrainCircuit } from 'lucide-react';
import type { FC } from 'react';

const Header: FC = () => {
  return (
    <header className="py-4 px-6">
      <div className="flex items-center gap-3">
        <BrainCircuit className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold font-headline text-foreground">
          Maitri <span className="font-light">Wellbeing Assistant</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
