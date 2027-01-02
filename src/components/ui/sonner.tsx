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
          toast: cn('type-body-dense! flex-wrap! focus-visible:outline-(length:--border-width-focus)! focus-visible:outline-ring! focus-visible:outline-solid!', own?.toast),
          // at large text the action moves under the message instead of squeezing it
          icon: cn('size-(--size-icon)!', own?.icon),
          content: cn('min-w-[min(12ch,100%)]!', own?.content),
          description: cn('text-muted-foreground!', own?.description),
          actionButton: cn('h-auto! min-h-(--size-target-min)! type-caption! bg-primary! text-primary-foreground! focus-visible:outline-(length:--border-width-focus)! focus-visible:outline-ring! focus-visible:outline-solid!', own?.actionButton),
          cancelButton: cn('h-auto! min-h-(--size-target-min)! type-caption! bg-secondary! text-secondary-foreground! focus-visible:outline-(length:--border-width-focus)! focus-visible:outline-ring! focus-visible:outline-solid!', own?.cancelButton),
          closeButton: cn('size-(--size-target-min)! border-border! bg-popover! text-popover-foreground! focus-visible:outline-(length:--border-width-focus)! focus-visible:outline-ring! focus-visible:outline-solid!', own?.closeButton),
        },
      }}
      {...props}
    />
  );
}

export { Toaster, toast };
