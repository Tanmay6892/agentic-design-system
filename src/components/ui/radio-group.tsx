'use client';

// Adapted from shadcn/ui RadioGroup (MIT). Radix handles arrow keys and roving focus.
import * as React from 'react';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn('grid gap-(--radio-gap)', className)} {...props} />;
}

function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        'group/radio peer relative inline-flex shrink-0 items-center justify-center size-(--radio-size)',
        // always round, also in sharp mode, so it never reads as a checkbox
        'rounded-full border-(length:--border-width-default) border-input bg-background transition-feedback',
        'after:absolute after:inset-[calc(-1*(var(--radio-hit-padding)+var(--border-width-default)))]',
        'data-[state=checked]:border-primary enabled:hover:border-muted-foreground enabled:data-[state=checked]:hover:border-primary-hover',
        'aria-invalid:border-destructive aria-invalid:enabled:hover:border-destructive',
        'aria-invalid:data-[state=checked]:border-destructive aria-invalid:enabled:data-[state=checked]:hover:border-destructive',
        'disabled:cursor-not-allowed disabled:opacity-disabled',
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator data-slot="radio-group-indicator" className="size-(--radio-dot-size) rounded-full bg-primary group-aria-invalid/radio:bg-destructive forced-colors:bg-[CanvasText]" />
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };
