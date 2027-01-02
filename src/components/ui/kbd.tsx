// Adapted from shadcn/ui Kbd (MIT). Shows a key; binding it is the app's job.
import * as React from 'react';
import { cn } from '../../lib/cn';

function Kbd({ className, ...props }: React.ComponentProps<'kbd'>) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        'inline-flex min-h-(--kbd-min-size) w-fit min-w-(--kbd-min-size) items-center justify-center px-(--kbd-padding-x) font-sans',
        'rounded-(--kbd-radius) border-(length:--border-width-default) border-border bg-muted type-caption text-muted-foreground select-none',
        'in-data-[slot=tooltip-content]:bg-transparent in-data-[slot=tooltip-content]:text-background [&_svg]:size-(--size-icon)',
        className,
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<'kbd'>) {
  return <kbd data-slot="kbd-group" className={cn('inline-flex items-center gap-inline-gap font-sans', className)} {...props} />;
}

export { Kbd, KbdGroup };
