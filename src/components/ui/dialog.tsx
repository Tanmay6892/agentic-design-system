'use client';

// Adapted from shadcn/ui Dialog (MIT). Radix handles focus trapping, Escape and focus return.
import * as React from 'react';
import { X } from 'lucide-react';
import { Dialog as DialogPrimitive } from 'radix-ui';
import { cn } from '../../lib/cn';
import { keepForList } from '../../lib/escape';
import { Button } from './button';

const Dialog = DialogPrimitive.Root;
const DialogPortal = DialogPrimitive.Portal;

function DialogTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn('fixed inset-0 z-overlay bg-overlay opacity-(--dialog-scrim-opacity) transition-enter starting:opacity-0', className)}
      {...props}
    />
  );
}

type DialogContentProps = React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean;
  /** A decision that must be answered: alertdialog role, no close button, outside clicks ignored. Escape still cancels. */
  alert?: boolean;
  /** An action is running: Escape, outside clicks and the close button do nothing. */
  busy?: boolean;
};

function DialogContent({ className, children, showCloseButton = true, alert = false, busy = false, onEscapeKeyDown, onInteractOutside, ...props }: DialogContentProps) {
  return (
    <DialogPortal>
      {/* A click on the scrim must not move focus out of a dialog that stays open. */}
      <DialogOverlay onMouseDown={alert || busy ? (event) => event.preventDefault() : undefined} />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        role={alert ? 'alertdialog' : 'dialog'}
        aria-busy={busy || undefined}
        onEscapeKeyDown={keepForList((event) => {
          if (busy) event.preventDefault();
          else onEscapeKeyDown?.(event);
        })}
        onInteractOutside={(event) => {
          if (busy || alert) event.preventDefault();
          else onInteractOutside?.(event);
        }}
        className={cn(
          'group/dialog fixed top-1/2 left-1/2 z-modal -translate-x-1/2 -translate-y-1/2',
          'flex flex-col gap-(--dialog-gap) p-(--dialog-padding)',
          'w-[calc(100%-2*var(--dialog-padding))] max-w-(--dialog-max-width)',
          // scrolls instead of leaving the viewport at large text sizes
          'max-h-[calc(100dvh-2*var(--dialog-padding))] overflow-y-auto',
          'rounded-(--dialog-radius) border-(length:--border-width-default) border-border bg-popover text-popover-foreground shadow-lg',
          'transition-enter starting:opacity-0',
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && !alert && (
          <DialogPrimitive.Close data-slot="dialog-close-x" asChild disabled={busy}>
            <Button variant="ghost" size="icon-sm" disabled={busy} className="absolute top-(--dialog-gap) right-(--dialog-gap)" aria-label="Close">
              <X aria-hidden="true" />
            </Button>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn('flex flex-col gap-inline-gap group-has-data-[slot=dialog-close-x]/dialog:pr-(--size-control-sm)', className)}
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="dialog-footer" className={cn('flex flex-col-reverse gap-inline-gap sm:flex-row sm:justify-end', className)} {...props} />;
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title data-slot="dialog-title" className={cn('type-surface-title', className)} {...props} />;
}

function DialogDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description data-slot="dialog-description" className={cn('type-body-dense text-muted-foreground', className)} {...props} />;
}

export { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger };
