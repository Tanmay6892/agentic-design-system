// Adapted from shadcn/ui Skeleton (MIT). The shape of content that is loading. Say "loading" once, on the region.
import * as React from 'react';
import { cn } from '../../lib/cn';

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      // the clear border keeps the shape visible in high contrast
      className={cn('rounded-(--skeleton-radius) border-(length:--border-width-default) border-transparent bg-muted motion-safe:animate-pulse', className)}
      {...props}
    />
  );
}

export { Skeleton };
