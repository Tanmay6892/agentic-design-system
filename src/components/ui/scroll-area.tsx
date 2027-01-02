'use client';

// Adapted from shadcn/ui ScrollArea (MIT). A bounded region with styled scrollbars. Give it a size and a label.
import * as React from 'react';
import { ScrollArea as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function ScrollBar({ className, orientation = 'vertical', ...props }: React.ComponentProps<typeof Primitive.ScrollAreaScrollbar>) {
  return (
    <Primitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn('flex touch-none select-none p-px', orientation === 'vertical' ? 'w-(--scroll-area-bar-size)' : 'h-(--scroll-area-bar-size) flex-col', className)}
      {...props}
    >
      <Primitive.ScrollAreaThumb data-slot="scroll-area-thumb" className="relative flex-1 rounded-full bg-input forced-colors:bg-[CanvasText]" />
    </Primitive.ScrollAreaScrollbar>
  );
}

function ScrollArea({ className, children, label, orientation = 'vertical', type = 'auto', ...props }: React.ComponentProps<typeof Primitive.Root> & { label: string; orientation?: 'vertical' | 'horizontal' | 'both' }) {
  return (
    <Primitive.Root data-slot="scroll-area" type={type} className={cn('relative overflow-hidden', className)} {...props}>
      {/* focusable so keyboard users can scroll it */}
      <Primitive.Viewport
        data-slot="scroll-area-viewport"
        tabIndex={0}
        role="region"
        aria-label={label}
        className={cn('size-full max-h-[inherit] rounded-[inherit] focus-visible:-outline-offset-2!', orientation === 'vertical' && '[&>div]:block!')}
      >
        {children}
      </Primitive.Viewport>
      {orientation !== 'horizontal' && <ScrollBar />}
      {orientation !== 'vertical' && <ScrollBar orientation="horizontal" />}
      <Primitive.Corner />
    </Primitive.Root>
  );
}

export { ScrollArea, ScrollBar };
