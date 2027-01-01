// Adapted from shadcn/ui Card (MIT). Every style value comes from a design token.
import * as React from 'react';
import { cn } from '../../lib/cn';

type Div = React.ComponentProps<'div'>;

function Card({ className, size = 'default', ...props }: Div & { size?: 'default' | 'sm' }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        'group/card flex flex-col gap-(--card-gap) py-(--card-inset) [--card-inset:var(--card-padding)] data-[size=sm]:[--card-inset:var(--card-padding-sm)]',
        'rounded-(--card-radius) border-(length:--border-width-default) border-border bg-card text-card-foreground',
        'has-data-[slot=card-footer]:pb-0',
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: Div) {
  return <div data-slot="card-header" className={cn('@container/card-header grid auto-rows-min items-start gap-x-(--card-gap) px-(--card-inset) has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto]', className)} {...props} />;
}

/** Wrap the text in the heading level that fits the page. */
function CardTitle({ className, ...props }: Div) {
  return <div data-slot="card-title" className={cn('type-surface-title min-w-0 wrap-break-word', className)} {...props} />;
}

function CardDescription({ className, ...props }: Div) {
  return <div data-slot="card-description" className={cn('type-body-dense text-muted-foreground', className)} {...props} />;
}

function CardAction({ className, ...props }: Div) {
  return <div data-slot="card-action" className={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end @max-[18rem]/card-header:col-start-1 @max-[18rem]/card-header:row-span-1 @max-[18rem]/card-header:row-start-auto @max-[18rem]/card-header:justify-self-start', className)} {...props} />;
}

function CardContent({ className, ...props }: Div) {
  return <div data-slot="card-content" className={cn('px-(--card-inset) type-body-dense', className)} {...props} />;
}

function CardFooter({ className, ...props }: Div) {
  return (
    <div
      data-slot="card-footer"
      className={cn('flex flex-wrap items-center gap-inline-gap p-(--card-inset) rounded-b-(--card-radius) border-t-(length:--border-width-default) border-border bg-muted text-muted-foreground', className)}
      {...props}
    />
  );
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
