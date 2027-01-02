// Toggle classes, shared by Toggle and ToggleGroup.
import { cva } from 'class-variance-authority';

export const toggleVariants = cva(
  [
    'inline-flex max-w-full items-center justify-center gap-inline-gap px-(--toggle-padding-x) text-center type-label select-none',
    'rounded-(--toggle-radius) border-(length:--border-width-default) transition-feedback',
    'data-[state=off]:hover:bg-accent data-[state=off]:hover:text-accent-foreground',
    // a full fill, so on and off differ by more than a tint
    'data-[state=on]:bg-primary data-[state=on]:text-primary-foreground',
    'forced-colors:data-[state=on]:forced-color-adjust-none forced-colors:data-[state=on]:bg-[Highlight] forced-colors:data-[state=on]:text-[HighlightText]',
    'disabled:pointer-events-none disabled:opacity-disabled aria-invalid:border-destructive',
    '[&_svg]:pointer-events-none [&_svg]:size-(--size-icon) [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: { default: 'border-transparent', outline: 'border-input' },
      size: {
        default: 'min-h-(--toggle-height) min-w-(--toggle-height)',
        sm: 'min-h-(--toggle-height-sm) min-w-(--toggle-height-sm)',
        lg: 'min-h-(--toggle-height-lg) min-w-(--toggle-height-lg)',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);
