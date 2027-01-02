'use client';

// Adapted from shadcn/ui Checkbox (MIT). Supports checked="indeterminate".
import * as React from 'react';
import { Check, Minus } from 'lucide-react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'group/checkbox peer relative inline-flex shrink-0 items-center justify-center size-(--checkbox-size)',
        'rounded-(--checkbox-radius) border-(length:--border-width-default) border-input bg-background transition-feedback',
        // invisible extra hit area: 16px box, 24px target
        'after:absolute after:inset-[calc(-1*(var(--checkbox-hit-padding)+var(--border-width-default)))]',
        'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
        'data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground',
        'enabled:hover:border-muted-foreground enabled:data-[state=checked]:hover:bg-primary-hover enabled:data-[state=indeterminate]:hover:bg-primary-hover',
        'aria-invalid:border-destructive aria-invalid:enabled:hover:border-destructive',
        'aria-invalid:data-[state=checked]:border-destructive aria-invalid:data-[state=checked]:bg-destructive aria-invalid:data-[state=checked]:text-destructive-foreground aria-invalid:enabled:data-[state=checked]:hover:bg-destructive-hover',
        'aria-invalid:data-[state=indeterminate]:border-destructive aria-invalid:data-[state=indeterminate]:bg-destructive aria-invalid:data-[state=indeterminate]:text-destructive-foreground aria-invalid:enabled:data-[state=indeterminate]:hover:bg-destructive-hover',
        'disabled:cursor-not-allowed disabled:opacity-disabled',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid place-content-center text-current [&_svg]:size-full">
        <Check aria-hidden="true" className="group-data-[state=indeterminate]/checkbox:hidden" />
        <Minus aria-hidden="true" className="hidden group-data-[state=indeterminate]/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
