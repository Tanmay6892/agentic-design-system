'use client';

// Adapted from shadcn/ui Sheet (MIT). A modal panel from an edge, for detail that keeps the page's context.
import * as React from 'react';
import { X } from 'lucide-react';
import { Dialog as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';
import { keepForList } from '../../lib/escape';
import { Button } from './button';

function Sheet(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root {...props} />;
}

function SheetTrigger(props: React.ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose(props: React.ComponentProps<typeof Primitive.Close>) {
  return <Primitive.Close data-slot="sheet-close" {...props} />;
}

const sides = {
  right: 'inset-y-0 right-0 w-[min(var(--sheet-width),calc(100%-var(--spacing-surface-padding)))] border-l-(length:--border-width-default)',
  left: 'inset-y-0 left-0 w-[min(var(--sheet-width),calc(100%-var(--spacing-surface-padding)))] border-r-(length:--border-width-default)',
  top: 'inset-x-0 top-0 max-h-[calc(100dvh-var(--size-control-lg))] border-b-(length:--border-width-default)',
  bottom: 'inset-x-0 bottom-0 max-h-[calc(100dvh-var(--size-control-lg))] border-t-(length:--border-width-default)',
};

function SheetContent({ className, children, side = 'right', showCloseButton = true, ...props }: React.ComponentProps<typeof Primitive.Content> & { side?: keyof typeof sides; showCloseButton?: boolean }) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay data-slot="sheet-overlay" className="fixed inset-0 z-overlay bg-overlay opacity-(--sheet-scrim-opacity) transition-enter starting:opacity-0" />
      <Primitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          'group/sheet fixed z-modal flex flex-col gap-(--sheet-gap) overflow-y-auto p-(--sheet-padding)',
          'border-border bg-popover text-popover-foreground shadow-lg transition-enter starting:opacity-0',
          sides[side],
          className,
        )}
        {...props}
        onEscapeKeyDown={keepForList(props.onEscapeKeyDown)}
      >
        {children}
        {showCloseButton && (
          <Primitive.Close data-slot="sheet-close-x" asChild>
            <Button variant="ghost" size="icon-sm" className="absolute top-(--sheet-gap) right-(--sheet-gap)" aria-label="Close">
              <X aria-hidden="true" />
            </Button>
          </Primitive.Close>
        )}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sheet-header" className={cn('flex flex-col gap-inline-gap group-has-data-[slot=sheet-close-x]/sheet:pr-(--size-control-sm)', className)} {...props} />;
}

function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sheet-footer" className={cn('mt-auto flex flex-col-reverse gap-inline-gap sm:flex-row sm:flex-wrap sm:justify-end', className)} {...props} />;
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof Primitive.Title>) {
  return <Primitive.Title data-slot="sheet-title" className={cn('type-surface-title wrap-break-word', className)} {...props} />;
}

function SheetDescription({ className, ...props }: React.ComponentProps<typeof Primitive.Description>) {
  return <Primitive.Description data-slot="sheet-description" className={cn('type-body-dense text-muted-foreground wrap-break-word', className)} {...props} />;
}

export { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger };
