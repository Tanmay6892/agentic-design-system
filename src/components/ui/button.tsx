'use client';

// Adapted from shadcn/ui Button (MIT). Every style value comes from a design token.
import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { LoaderCircle } from 'lucide-react';
import { Slot } from 'radix-ui';
import { cn } from '../../lib/cn';
import { buttonVariants } from './button-variants';

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** Shows a spinner, keeps focus and ignores clicks. Not applied with asChild. */
    loading?: boolean;
  };

function Button({ className, variant = 'default', size = 'default', asChild = false, loading = false, onClick, onClickCapture, tabIndex, children, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button';
  const busy = loading && !asChild;
  const iconOnly = size?.startsWith('icon');
  // A link ignores the disabled attribute, so block and announce it ourselves.
  const disabledChild = asChild && Boolean(props.disabled);

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-disabled={disabledChild || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
      tabIndex={disabledChild ? -1 : tabIndex}
      aria-busy={busy || props['aria-busy']}
      aria-disabled={busy || disabledChild || props['aria-disabled']}
      onClickCapture={(event: React.MouseEvent<HTMLButtonElement>) => {
        if (disabledChild) {
          event.preventDefault();
          event.stopPropagation();
        } else onClickCapture?.(event);
      }}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        if (busy) event.preventDefault();
        else onClick?.(event);
      }}
    >
      {busy ? (
        <>
          <LoaderCircle data-slot="spinner" aria-hidden="true" className="animate-spin motion-reduce:animate-none" />
          {iconOnly ? null : children}
        </>
      ) : (
        children
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
