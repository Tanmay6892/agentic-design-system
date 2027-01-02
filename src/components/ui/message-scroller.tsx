'use client';

// Adapted from shadcn/ui MessageScroller (MIT). @shadcn/react follows new messages and stops when the reader scrolls away.
import * as React from 'react';
import { ArrowDown } from 'lucide-react';
import { MessageScroller as Primitive, useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility } from '@shadcn/react/message-scroller';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';
import { Button } from './button';
import type { buttonVariants } from './button-variants';

function MessageScrollerProvider(props: React.ComponentProps<typeof Primitive.Provider>) {
  return <Primitive.Provider {...props} />;
}

function MessageScroller({ className, ...props }: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="message-scroller" className={cn('relative flex size-full min-h-0 flex-col overflow-hidden', className)} {...props} />;
}

function MessageScrollerViewport({ className, ...props }: React.ComponentProps<typeof Primitive.Viewport>) {
  return (
    <Primitive.Viewport
      data-slot="message-scroller-viewport"
      // the focus ring sits inside, because the root clips it
      className={cn('size-full min-h-0 min-w-0 overflow-y-auto overscroll-contain data-pending-scroll:invisible focus-visible:-outline-offset-(--border-width-focus)', className)}
      {...props}
    />
  );
}

function MessageScrollerContent({ className, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return <Primitive.Content data-slot="message-scroller-content" className={cn('flex h-max min-h-full flex-col gap-(--message-scroller-gap)', className)} {...props} />;
}

function MessageScrollerItem({ className, scrollAnchor = false, ...props }: React.ComponentProps<typeof Primitive.Item>) {
  return <Primitive.Item data-slot="message-scroller-item" scrollAnchor={scrollAnchor} className={cn('min-w-0 shrink-0', className)} {...props} />;
}

function MessageScrollerButton({
  direction = 'end',
  className,
  children,
  render,
  variant = 'outline',
  size = 'icon-sm',
  ...props
}: React.ComponentProps<typeof Primitive.Button> & VariantProps<typeof buttonVariants>) {
  return (
    <Primitive.Button
      data-slot="message-scroller-button"
      direction={direction}
      render={render ?? <Button variant={variant} size={size} />}
      className={cn(
        'absolute left-1/2 -translate-x-1/2 shadow-md transition-feedback data-[active=false]:pointer-events-none data-[active=false]:invisible data-[active=false]:opacity-0',
        direction === 'end' ? 'bottom-(--message-scroller-button-offset)' : 'top-(--message-scroller-button-offset) [&_svg]:rotate-180',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDown aria-hidden="true" />
          <span className="sr-only">{direction === 'end' ? 'Scroll to latest' : 'Scroll to start'}</span>
        </>
      )}
    </Primitive.Button>
  );
}

export {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
};
