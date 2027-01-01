'use client';

// Adapted from shadcn/ui Label (MIT).
import * as React from 'react';
import { Label as LabelPrimitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        'flex items-center gap-inline-gap select-none type-label text-foreground',
        'peer-disabled:opacity-disabled group-data-[disabled=true]/field:opacity-disabled',
        className,
      )}
      {...props}
    />
  );
}

export { Label };
