// Adapted from shadcn/ui Input (MIT). Every style value comes from a design token.
import * as React from 'react';
import { cn } from '../../lib/cn';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'w-full min-w-0 h-(--input-height) px-(--input-padding-x) py-(--input-padding-y)',
        'rounded-(--input-radius) border-(length:--border-width-default) border-input bg-background text-foreground',
        // body (16px) on small screens stops iOS zooming on focus
        'type-body md:type-body-dense placeholder:text-muted-foreground transition-feedback',
        'disabled:pointer-events-none disabled:opacity-disabled aria-invalid:border-destructive',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
