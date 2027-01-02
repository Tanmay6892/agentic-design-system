'use client';

// Adapted from shadcn/ui Sonner (MIT). Short, passing results. Anything that needs an answer is not a toast.
import * as React from 'react';
import { CircleCheck, Info, LoaderCircle, OctagonX, TriangleAlert, X } from 'lucide-react';
import { Toaster as Primitive, toast, type ToasterProps } from 'sonner';
import { cn } from '../../lib/cn';

// Colours come from tokens, so .dark applies without a theme prop.
function Toaster({ toastOptions, style, ...props }: ToasterProps) {
  const own = toastOptions?.classNames;
  return (
    <Primitive
      closeButton
      icons={{
        success: <CircleCheck aria-hidden="true" className="size-(--size-icon) text-success" />,
        info: <Info aria-hidden="true" className="size-(--size-icon) text-info" />,
        warning: <TriangleAlert aria-hidden="true" className="size-(--size-icon) text-warning" />,
        error: <OctagonX aria-hidden="true" className="size-(--size-icon) text-destructive" />,
        loading: <LoaderCircle aria-hidden="true" className="size-(--size-icon) motion-safe:animate-spin" />,
        close: <X aria-hidden="true" className="size-(--size-icon)" />,
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--toast-radius)',
          '--width': 'var(--toast-width)',
          fontFamily: 'inherit',
          ...style,
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: {
          ...own,
          toast: cn('type-body-dense! focus-visible:outline-(length:--border-width-focus)! focus-visible:outline-ring! focus-visible:outline-solid!', own?.toast),
          description: cn('text-muted-foreground!', own?.description),
          actionButton: cn('bg-primary! text-primary-foreground!', own?.actionButton),
          cancelButton: cn('bg-secondary! text-secondary-foreground!', own?.cancelButton),
          closeButton: cn('border-border! bg-popover! text-popover-foreground!', own?.closeButton),
        },
      }}
      {...props}
    />
  );
}

export { Toaster, toast };
