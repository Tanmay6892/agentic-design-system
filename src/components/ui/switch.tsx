'use client';

// Adapted from shadcn/ui Switch (MIT). For settings that apply at once.
import * as React from 'react';
import { LoaderCircle } from 'lucide-react';
import { Switch as SwitchPrimitive } from 'radix-ui';
import { cn } from '../../lib/cn';

type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  /** The change is being saved: keeps focus, shows a spinner and ignores further toggles. */
  loading?: boolean;
};

function Switch({ className, loading = false, onClick, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'group/switch peer relative inline-flex shrink-0 items-center w-(--switch-width) h-(--switch-height)',
        'rounded-(--switch-radius) border-(length:--border-width-focus) border-transparent bg-input transition-feedback',
        'after:absolute after:inset-[calc(-1*(var(--switch-hit-padding)+var(--border-width-default)))]',
        'enabled:hover:bg-muted-foreground data-[state=checked]:bg-primary enabled:data-[state=checked]:hover:bg-primary-hover',
        'forced-colors:data-[state=checked]:forced-color-adjust-none forced-colors:data-[state=checked]:bg-[Highlight] forced-colors:focus-visible:outline-[CanvasText]',
        'disabled:cursor-not-allowed disabled:opacity-disabled aria-busy:cursor-progress',
        className,
      )}
      {...props}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={(event) => {
        // preventDefault stops Radix from toggling
        if (loading) event.preventDefault();
        else onClick?.(event);
      }}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="grid place-content-center size-(--switch-thumb) rounded-(--switch-radius) bg-background text-foreground transition-feedback data-[state=checked]:translate-x-[calc(var(--switch-width)-var(--switch-height))] data-[state=checked]:bg-primary-foreground data-[state=checked]:text-primary forced-colors:forced-color-adjust-none forced-colors:bg-[CanvasText] forced-colors:text-[Canvas] forced-colors:data-[state=checked]:bg-[HighlightText] forced-colors:data-[state=checked]:text-[Highlight]"
      >
        {loading && <LoaderCircle aria-hidden="true" className="size-(--switch-thumb) animate-spin motion-reduce:animate-none" />}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}

export { Switch };
