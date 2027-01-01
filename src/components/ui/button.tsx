// Adapted from shadcn/ui Button (MIT). Every value comes from a design token.
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { LoaderCircle } from 'lucide-react';
import { Slot } from 'radix-ui';

const buttonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-inline-gap whitespace-nowrap select-none',
    'rounded-(--button-radius) border-(length:--border-width-default) border-transparent',
    'min-h-(--button-min-height) type-label transition-feedback',
    'disabled:pointer-events-none disabled:opacity-disabled',
    'aria-busy:cursor-progress',
    '[&_svg]:pointer-events-none [&_svg]:size-(--size-icon) [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        // `input`, not `border`: the outline is what identifies the control (3:1).
        outline: 'border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground aria-expanded:bg-accent',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover',
        ghost: 'text-foreground hover:bg-accent hover:text-accent-foreground aria-expanded:bg-accent',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive-hover',
        link: 'text-link underline underline-offset-4 hover:decoration-(length:--border-width-focus)',
      },
      size: {
        // xs is the 24px minimum hit area (a minimum, so it grows with text size). Not for approval actions.
        xs: 'px-(--button-padding-x) type-caption',
        sm: 'h-(--size-control-sm) px-(--button-padding-x) py-(--button-padding-y)',
        default: 'h-(--button-height) px-(--button-padding-x) py-(--button-padding-y)',
        lg: 'h-(--size-control-lg) px-(--button-padding-x) py-(--button-padding-y)',
        'icon-xs': 'min-w-(--button-min-height)',
        'icon-sm': 'size-(--size-control-sm)',
        icon: 'size-(--button-height)',
        'icon-lg': 'size-(--size-control-lg)',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** Shows a spinner, keeps focus and ignores clicks. Not applied with asChild. */
    loading?: boolean;
  };

function Button({ className, variant = 'default', size = 'default', asChild = false, loading = false, onClick, children, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button';
  const busy = loading && !asChild;
  const iconOnly = size?.startsWith('icon');

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
      aria-busy={busy || undefined}
      aria-disabled={busy || props['aria-disabled']}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        if (busy) event.preventDefault();
        else onClick?.(event);
      }}
    >
      {busy ? (
        <>
          <LoaderCircle aria-hidden="true" className="animate-spin motion-reduce:animate-none" />
          {iconOnly ? null : children}
        </>
      ) : (
        children
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
