'use client';

// Adapted from shadcn/ui Progress (MIT). Give it a name with aria-label or aria-labelledby.
import * as React from 'react';
import { Progress as ProgressPrimitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function Progress({ className, value, max = 100, ...props }: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const known = typeof value === 'number';
  const done = known ? Math.min(Math.max(value / max, 0), 1) * 100 : 0;
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      max={max}
      className={cn('relative h-(--progress-height) w-full overflow-hidden rounded-(--progress-radius) bg-muted', className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        // unknown amount: a short pulsing segment, not an empty or full bar
        className={cn('h-full bg-primary transition-feedback', known ? 'w-full' : 'w-1/3 animate-pulse motion-reduce:animate-none')}
        style={known ? { transform: `translateX(-${100 - done}%)` } : undefined}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
