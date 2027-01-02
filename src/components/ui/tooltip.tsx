'use client';

// Adapted from shadcn/ui Tooltip (MIT). A short hint on hover or focus. Never the only place for information.
import * as React from 'react';
import { Tooltip as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function TooltipProvider({ delayDuration = 0, ...props }: React.ComponentProps<typeof Primitive.Provider>) {
  return <Primitive.Provider delayDuration={delayDuration} {...props} />;
}

function Tooltip(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root {...props} />;
}

function TooltipTrigger(props: React.ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({ className, sideOffset = 0, children, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          'z-toast inline-flex w-fit max-w-[min(var(--tooltip-max-width),var(--radix-tooltip-content-available-width))] items-center gap-inline-gap wrap-break-word',
          // the clear border shows as an edge in high contrast
          'rounded-(--tooltip-radius) border-(length:--border-width-default) border-transparent bg-foreground px-(--tooltip-padding-x) py-(--tooltip-padding-y) type-caption text-background',
          'transition-enter starting:opacity-0',
          className,
        )}
        {...props}
      >
        {children}
        <Primitive.Arrow className="fill-foreground" />
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
