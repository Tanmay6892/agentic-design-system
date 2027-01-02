// Adapted from shadcn/ui Alert (MIT). Put an icon first; colour must not carry the meaning alone.
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';

const alertVariants = cva(
  [
    'grid w-full grid-cols-[minmax(0,1fr)] gap-y-inline-gap p-(--alert-padding)',
    'rounded-(--alert-radius) border-(length:--border-width-default) bg-card text-card-foreground',
    'has-[>svg]:grid-cols-[auto_minmax(0,1fr)] has-[>svg]:gap-x-(--alert-gap) *:[svg]:row-span-3 *:[svg]:size-(--alert-icon-size)',
  ],
  {
    variants: {
      variant: {
        default: 'border-border *:[svg]:text-muted-foreground',
        destructive: 'border-destructive *:[svg]:text-destructive',
        info: 'border-info *:[svg]:text-info',
        success: 'border-success *:[svg]:text-success',
        warning: 'border-warning *:[svg]:text-warning',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

type AlertProps = React.ComponentProps<'div'> &
  VariantProps<typeof alertVariants> & {
    /** Set when the message appears after the page has loaded, so it is announced. */
    announce?: boolean;
  };

function Alert({ className, variant = 'default', announce = false, ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role={announce ? (variant === 'destructive' ? 'alert' : 'status') : undefined}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-title" className={cn('type-label min-w-0 wrap-break-word', className)} {...props} />;
}

function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-description" className={cn('type-body-dense min-w-0 wrap-break-word text-muted-foreground', className)} {...props} />;
}

function AlertAction({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-action" className={cn('flex flex-wrap gap-inline-gap col-start-1 in-[[data-slot=alert]:has(>svg)]:col-start-2', className)} {...props} />;
}

export { Alert, AlertAction, AlertDescription, AlertTitle };
