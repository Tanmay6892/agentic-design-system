// Badge classes. Colour is never the only signal: a badge always carries a text label.
import { cva } from 'class-variance-authority';

export const badgeVariants = cva(
  [
    'inline-flex w-fit max-w-full shrink-0 items-center justify-center gap-inline-gap text-center wrap-break-word',
    'min-h-(--badge-min-height) px-(--badge-padding-x) rounded-(--badge-radius) type-caption transition-feedback',
    'border-(length:--border-width-default) border-transparent',
    '[&>svg]:pointer-events-none [&>svg]:size-(--size-icon) [&>svg]:shrink-0',
    '[a&]:underline-offset-(--button-link-underline-offset) [a&]:hover:underline [a&]:active:underline',
  ],
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground [a&]:hover:bg-primary-hover',
        secondary: 'bg-secondary text-secondary-foreground [a&]:hover:bg-secondary-hover',
        outline: 'border-border text-foreground [a&]:hover:bg-accent',
        ghost: 'text-foreground [a&]:hover:bg-accent',
        link: 'text-link underline',
        destructive: 'bg-destructive text-destructive-foreground [a&]:hover:bg-destructive-hover',
        success: 'bg-success text-success-foreground',
        warning: 'bg-warning text-warning-foreground',
        info: 'bg-info text-info-foreground',
        // machine-generated or running agent content only
        agent: 'bg-agent text-agent-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);
