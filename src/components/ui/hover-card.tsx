'use client';

// Adapted from shadcn/ui HoverCard (MIT). A preview for mouse users. Everything in it must also be reachable by following the trigger.
import * as React from 'react';
import { HoverCard as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function HoverCard(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root {...props} />;
}

function HoverCardTrigger(props: React.ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="hover-card-trigger" {...props} />;
}

function HoverCardContent({ className, align = 'center', sideOffset = 4, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="hover-card-content"
        align={align}
        sideOffset={sideOffset}
        collisionPadding={8}
        className={cn(
          'z-modal w-[min(var(--hover-card-width),var(--radix-hover-card-content-available-width))] p-(--hover-card-padding) type-body-dense wrap-break-word',
          'rounded-(--hover-card-radius) border-(length:--border-width-default) border-border bg-popover text-popover-foreground shadow-md transition-enter starting:opacity-0',
          className,
        )}
        {...props}
      />
    </Primitive.Portal>
  );
}

export { HoverCard, HoverCardContent, HoverCardTrigger };
