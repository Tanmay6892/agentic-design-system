// Adapted from shadcn/ui Input (MIT). Every style value comes from a design token.
import * as React from 'react';
import { cn } from '../../lib/cn';

const sizes = {
  sm: 'h-(--size-control-sm)',
  default: 'h-(--input-height)',
  lg: 'h-(--size-control-lg)',
};

// `size` replaces the native character-width attribute; set width with a class.
function Input({ className, type, size = 'default', ...props }: Omit<React.ComponentProps<'input'>, 'size'> & { size?: keyof typeof sizes }) {
  return (
    <input
      type={type}
      data-slot="input"
      data-size={size}
      className={cn(
        'w-full min-w-0 px-(--input-padding-x) py-(--input-padding-y)',
        'rounded-(--input-radius) border-(length:--border-width-default) border-input bg-background text-foreground',
        // body (16px) on small screens stops iOS zooming on focus
        'type-body md:type-body-dense placeholder:text-muted-foreground transition-feedback',
        'enabled:hover:border-muted-foreground read-only:bg-muted read-only:enabled:hover:border-input',
        'disabled:pointer-events-none disabled:opacity-disabled aria-invalid:border-destructive aria-invalid:enabled:hover:border-destructive',
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

export { Input };
