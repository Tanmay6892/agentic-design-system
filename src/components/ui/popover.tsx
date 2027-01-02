'use client';

// Adapted from shadcn/ui Popover (MIT). Non-modal panel for a few related controls or details.
import * as React from 'react';
import { Popover as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';
import { keepForList } from '../../lib/escape';

function Popover(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root {...props} />;
}

function PopoverTrigger(props: React.ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverAnchor(props: React.ComponentProps<typeof Primitive.Anchor>) {
  return <Primitive.Anchor data-slot="popover-anchor" {...props} />;
}

function PopoverContent({ className, align = 'center', sideOffset = 4, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        collisionPadding={8}
        className={cn(
          'z-modal flex w-(--popover-width) max-w-(--radix-popover-content-available-width) flex-col gap-(--popover-gap) p-(--popover-padding)',
          'max-h-(--radix-popover-content-available-height) overflow-y-auto type-body-dense wrap-break-word',
          'rounded-(--popover-radius) border-(length:--border-width-default) border-border bg-popover text-popover-foreground shadow-md',
          'transition-enter starting:opacity-0',
          className,
        )}
        {...props}
        onEscapeKeyDown={keepForList(props.onEscapeKeyDown)}
      />
    </Primitive.Portal>
  );
}

function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="popover-header" className={cn('flex flex-col gap-inline-gap', className)} {...props} />;
}

// Link these to PopoverContent with aria-labelledby and aria-describedby.
function PopoverTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="popover-title" className={cn('type-label', className)} {...props} />;
}

function PopoverDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p data-slot="popover-description" className={cn('text-muted-foreground', className)} {...props} />;
}

export { Popover, PopoverAnchor, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger };
