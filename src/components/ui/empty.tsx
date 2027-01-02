// Adapted from shadcn/ui Empty (MIT). Nothing here yet: say why, and what to do next.
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';

function Empty({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty" className={cn('flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-(--empty-gap) rounded-(--empty-radius) border-dashed border-border p-(--empty-padding) text-center text-balance', className)} {...props} />;
}

function EmptyHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-header" className={cn('flex max-w-(--empty-max-width) min-w-0 flex-col items-center gap-inline-gap', className)} {...props} />;
}

const emptyMediaVariants = cva('flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0', {
  variants: { variant: { default: '', icon: 'size-(--empty-media-size) rounded-(--radius-control) bg-muted text-foreground [&_svg]:size-(--size-icon)' } },
  defaultVariants: { variant: 'default' },
});

function EmptyMedia({ className, variant = 'default', ...props }: React.ComponentProps<'div'> & VariantProps<typeof emptyMediaVariants>) {
  return <div data-slot="empty-icon" data-variant={variant} className={cn(emptyMediaVariants({ variant }), className)} {...props} />;
}

function EmptyTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-title" className={cn('max-w-full type-label wrap-break-word', className)} {...props} />;
}

function EmptyDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-description" className={cn('max-w-full type-body-dense text-muted-foreground wrap-break-word [&>a]:underline [&>a:hover]:text-foreground', className)} {...props} />;
}

function EmptyContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-content" className={cn('flex w-full max-w-(--empty-max-width) min-w-0 flex-col items-center gap-inline-gap type-body-dense', className)} {...props} />;
}

export { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle };
