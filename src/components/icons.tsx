import { cn } from '@/lib/utils';
import React from 'react';

export const Logo = ({ className }: { className?: string }) => (
  <div className={cn('font-headline text-xl font-bold tracking-tight', className)}>
    Cloud<span className="text-primary">Data</span>
  </div>
);
