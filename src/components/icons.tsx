import { cn } from '@/lib/utils';
import React from 'react';

export const Logo = ({ className }: { className?: string }) => (
  <div className={cn('font-headline text-xl font-bold tracking-tight', className)}>
    DataViz<span className="text-primary">Folio</span>
  </div>
);
