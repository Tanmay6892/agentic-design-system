'use client';

// Adapted from shadcn/ui AlertDialog (MIT). A decision that must be answered: focus starts on Cancel,
// outside clicks are ignored and Escape cancels.
import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { AlertDialog as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';
import { keepForList } from '../../lib/escape';
import { Button } from './button';
import type { buttonVariants } from './button-variants';

function AlertDialog(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root {...props} />;
}

function AlertDialogTrigger(props: React.ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

function AlertDialogPortal(props: React.ComponentProps<typeof Primitive.Portal>) {
  return <Primitive.Portal {...props} />;
}

function AlertDialogOverlay({ className, ...props }: React.ComponentProps<typeof Primitive.Overlay>) {
  return <Primitive.Overlay data-slot="alert-dialog-overlay" className={cn('fixed inset-0 z-overlay bg-overlay opacity-(--alert-dialog-scrim-opacity) transition-enter starting:opacity-0', className)} {...props} />;
}

function AlertDialogContent({ className, size = 'default', ...props }: React.ComponentProps<typeof Primitive.Content> & { size?: 'default' | 'sm' }) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <Primitive.Content
        data-slot="alert-dialog-content"
        data-size={size}
        className={cn(
          'group/alert-dialog-content fixed top-1/2 left-1/2 z-modal flex -translate-x-1/2 -translate-y-1/2 flex-col gap-(--alert-dialog-gap) p-(--alert-dialog-padding)',
          'w-[calc(100%-2*var(--alert-dialog-padding))] max-w-(--alert-dialog-max-width) data-[size=sm]:max-w-(--alert-dialog-max-width-sm)',
          'max-h-[calc(100dvh-2*var(--alert-dialog-padding))] overflow-y-auto',
          'rounded-(--alert-dialog-radius) border-(length:--border-width-default) border-border bg-popover text-popover-foreground shadow-lg',
          'transition-enter starting:opacity-0',
          className,
        )}
        {...props}
        onEscapeKeyDown={keepForList(props.onEscapeKeyDown)}
      />
    </AlertDialogPortal>
  );
}

function AlertDialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-dialog-header" className={cn('flex min-w-0 flex-col gap-inline-gap', className)} {...props} />;
}

function AlertDialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-dialog-footer" className={cn('flex flex-col-reverse gap-inline-gap sm:flex-row sm:flex-wrap sm:justify-end', className)} {...props} />;
}

function AlertDialogMedia({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-dialog-media" aria-hidden="true" className={cn('flex size-(--alert-dialog-media-size) shrink-0 items-center justify-center rounded-(--radius-control) bg-muted [&_svg]:size-(--size-icon)', className)} {...props} />;
}

function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof Primitive.Title>) {
  return <Primitive.Title data-slot="alert-dialog-title" className={cn('type-surface-title wrap-break-word', className)} {...props} />;
}

function AlertDialogDescription({ className, ...props }: React.ComponentProps<typeof Primitive.Description>) {
  return <Primitive.Description data-slot="alert-dialog-description" className={cn('type-body-dense text-pretty text-muted-foreground wrap-break-word', className)} {...props} />;
}

type Look = VariantProps<typeof buttonVariants>;

function AlertDialogAction({ className, variant = 'default', size = 'default', ...props }: React.ComponentProps<typeof Primitive.Action> & Look) {
  return (
    <Button variant={variant} size={size} className={className} asChild>
      <Primitive.Action data-slot="alert-dialog-action" {...props} />
    </Button>
  );
}

function AlertDialogCancel({ className, variant = 'outline', size = 'default', ...props }: React.ComponentProps<typeof Primitive.Cancel> & Look) {
  return (
    <Button variant={variant} size={size} className={className} asChild>
      <Primitive.Cancel data-slot="alert-dialog-cancel" {...props} />
    </Button>
  );
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
};
