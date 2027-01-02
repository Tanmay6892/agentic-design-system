'use client';

// Adapted from shadcn/ui Separator (MIT). Decorative by default; pass decorative={false} when it carries meaning.
import * as React from 'react';
import { Separator as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function Separator({ className, orientation = 'horizontal', decorative = true, ...props }: React.ComponentProps<typeof Primitive.Root>) {
  return (
    <Primitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        'shrink-0 bg-border forced-colors:bg-[CanvasText]',
        'data-[orientation=horizontal]:h-(--separator-thickness) data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-(--separator-thickness) data-[orientation=vertical]:self-stretch',
        className,
      )}
      {...props}
    />
  );
}

export { Separator };
