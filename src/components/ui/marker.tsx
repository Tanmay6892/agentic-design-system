// Adapted from shadcn/ui Marker (MIT). A note between turns: a status, a system event, a date.
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { cn } from '../../lib/cn';

const markerVariants = cva(
  'group/marker relative flex min-h-(--size-target-min) w-full items-center gap-(--marker-gap) text-left type-body-dense text-muted-foreground [a]:underline [a]:hover:text-foreground [button]:cursor-pointer [button]:hover:text-foreground',
  {
    variants: {
      variant: {
        default: '',
        separator: 'before:h-(--border-width-default) before:min-w-0 before:flex-1 before:bg-border after:h-(--border-width-default) after:min-w-0 after:flex-1 after:bg-border',
        border: 'border-b-(length:--border-width-default) border-border pb-inline-gap',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

function Marker({ className, variant = 'default', asChild = false, ...props }: React.ComponentProps<'div'> & VariantProps<typeof markerVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'div';
  return <Comp data-slot="marker" data-variant={variant} className={cn(markerVariants({ variant }), className)} {...props} />;
}

function MarkerIcon({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="marker-icon" aria-hidden="true" className={cn('flex size-(--marker-icon-size) shrink-0 items-center justify-center [&_svg]:size-full', className)} {...props} />;
}

function MarkerContent({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="marker-content" className={cn('min-w-0 wrap-break-word group-data-[variant=separator]/marker:text-center', className)} {...props} />;
}

export { Marker, MarkerContent, MarkerIcon, markerVariants };
