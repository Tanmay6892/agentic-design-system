'use client';

// Adapted from shadcn/ui Progress (MIT). Give it a name with aria-label or aria-labelledby.
import * as React from 'react';
import { Progress as ProgressPrimitive } from 'radix-ui';
import { cn } from '../../lib/cn';

// "120 of 240" for counts; a percentage only when the scale already is one
const countLabel = (value: number, max: number) => (max === 100 ? `${Math.round(value)}%` : `${value} of ${max}`);

function Progress({ className, value, max = 100, getValueLabel = countLabel, ...props }: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  // Radix treats out-of-range numbers as unknown, so clamp before passing them on
  const total = Number.isFinite(max) && max > 0 ? max : 100;
  const now = typeof value === 'number' && !Number.isNaN(value) ? Math.min(Math.max(value, 0), total) : null;
  const known = now !== null;
  const done = known ? (now / total) * 100 : 0;
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={now}
      max={total}
      getValueLabel={getValueLabel}
      className={cn('relative h-(--progress-height) w-full overflow-hidden rounded-(--progress-radius) bg-muted forced-colors:border-(length:--border-width-default) forced-colors:border-[CanvasText]', className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        // unknown amount: a short pulsing segment, not an empty or full bar
        className={cn('h-full bg-primary transition-feedback forced-colors:bg-[Highlight]', known ? 'w-full' : 'w-1/3 animate-pulse motion-reduce:animate-none')}
        style={known ? { transform: `translateX(-${100 - done}%)` } : undefined}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
