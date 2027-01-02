// Adapted from shadcn/ui Textarea (MIT). Every style value comes from a design token.
import * as React from 'react';
import { cn } from '../../lib/cn';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        // grows with its content where field-sizing is supported; manual resize elsewhere
        'block w-full min-w-0 field-sizing-content resize-y min-h-(--textarea-min-height) px-(--textarea-padding-x) py-(--textarea-padding-y)',
        'rounded-(--textarea-radius) border-(length:--border-width-default) border-input bg-background text-foreground',
        'type-body md:type-body-dense placeholder:text-muted-foreground transition-feedback',
        'enabled:hover:border-muted-foreground read-only:bg-muted read-only:enabled:hover:border-input',
        'disabled:pointer-events-none disabled:opacity-disabled aria-invalid:border-destructive aria-invalid:enabled:hover:border-destructive',
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
