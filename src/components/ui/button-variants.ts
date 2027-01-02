// Button classes. Kept outside button.tsx so Server Components can call buttonVariants().
import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-inline-gap max-w-full text-center select-none',
    'rounded-(--button-radius) border-(length:--border-width-default) border-transparent',
    'min-h-(--button-min-height) transition-feedback',
    'disabled:pointer-events-none disabled:opacity-disabled',
    // Links (asChild) have no :disabled, so they get a data attribute.
    'data-disabled:pointer-events-none data-disabled:opacity-disabled',
    'aria-busy:cursor-progress',
    // While loading, the spinner takes the place of the label's icon.
    'aria-busy:[&>svg:not([data-slot=spinner])]:hidden',
    '[&_svg]:pointer-events-none [&_svg]:size-(--size-icon) [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-hover',
        // `input`, not `border`: the outline is what identifies the control (3:1).
        outline: 'border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground aria-expanded:bg-accent',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-hover',
        ghost: 'text-foreground hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground aria-expanded:bg-accent',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive-hover active:bg-destructive-hover',
        link: 'text-link underline underline-offset-(--button-link-underline-offset) hover:decoration-(length:--border-width-focus) active:decoration-(length:--border-width-focus)',
      },
      size: {
        // xs is the 24px minimum hit area (a minimum, so it grows with text size). Not for approval actions.
        xs: 'px-(--button-padding-x) type-caption',
        sm: 'type-label min-h-(--size-control-sm) px-(--button-padding-x) py-(--button-padding-y)',
        default: 'type-label min-h-(--button-height) px-(--button-padding-x) py-(--button-padding-y)',
        lg: 'type-label min-h-(--size-control-lg) px-(--button-padding-x) py-(--button-padding-y)',
        'icon-xs': 'type-label min-w-(--button-min-height)',
        'icon-sm': 'type-label size-(--size-control-sm)',
        icon: 'type-label size-(--button-height)',
        'icon-lg': 'type-label size-(--size-control-lg)',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);
