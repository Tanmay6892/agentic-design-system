'use client';

// Adapted from shadcn/ui Drawer (MIT), built on vaul. A modal panel you can swipe away; made for touch.
import * as React from 'react';
import { X } from 'lucide-react';
import { Drawer as Primitive } from 'vaul';
import { cn } from '../../lib/cn';
import { keepForList } from '../../lib/escape';
import { Button } from './button';

// vaul leaves focus on the opener unless asked; a modal panel has to take it.
function Drawer({ autoFocus = true, ...props }: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root autoFocus={autoFocus} {...props} />;
}

function DrawerTrigger(props: React.ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="drawer-trigger" {...props} />;
}

function DrawerClose(props: React.ComponentProps<typeof Primitive.Close>) {
  return <Primitive.Close data-slot="drawer-close" {...props} />;
}

const still = 'motion-reduce:animate-none! motion-reduce:transition-none!';

function DrawerContent({ className, children, showCloseButton = true, ...props }: React.ComponentProps<typeof Primitive.Content> & { showCloseButton?: boolean }) {
  return (
    <Primitive.Portal>
      {/* vaul fades the overlay to full opacity, so the scrim strength lives in the colour */}
      <Primitive.Overlay data-slot="drawer-overlay" className={cn('fixed inset-0 z-overlay bg-[color-mix(in_oklab,var(--color-overlay)_calc(var(--drawer-scrim-opacity)*100%),transparent)]', still)} />
      <Primitive.Content
        data-slot="drawer-content"
        className={cn(
          'group/drawer fixed z-modal flex flex-col gap-(--drawer-gap) p-(--drawer-padding) border-border bg-popover text-popover-foreground',
          'data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:max-h-[85dvh] data-[vaul-drawer-direction=bottom]:rounded-t-(--drawer-radius) data-[vaul-drawer-direction=bottom]:border-t-(length:--border-width-default)',
          'data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:max-h-[85dvh] data-[vaul-drawer-direction=top]:rounded-b-(--drawer-radius) data-[vaul-drawer-direction=top]:border-b-(length:--border-width-default)',
          'data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-full sm:data-[vaul-drawer-direction=right]:w-(--drawer-size) data-[vaul-drawer-direction=right]:border-l-(length:--border-width-default)',
          'data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-full sm:data-[vaul-drawer-direction=left]:w-(--drawer-size) data-[vaul-drawer-direction=left]:border-r-(length:--border-width-default)',
          still,
          className,
        )}
        {...props}
        onEscapeKeyDown={keepForList(props.onEscapeKeyDown)}
      >
        <div aria-hidden="true" className="mx-auto hidden h-(--drawer-handle-height) w-(--drawer-handle-width) shrink-0 rounded-full bg-input group-data-[vaul-drawer-direction=bottom]/drawer:block forced-colors:bg-[CanvasText]" />
        <div className="flex min-h-0 flex-col gap-(--drawer-gap) overflow-y-auto">{children}</div>
        {/* swiping is never the only way out */}
        {showCloseButton && (
          <Primitive.Close asChild>
            <Button variant="ghost" size="icon-sm" className="absolute top-(--drawer-gap) right-(--drawer-gap)" aria-label="Close">
              <X aria-hidden="true" />
            </Button>
          </Primitive.Close>
        )}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

function DrawerHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="drawer-header" className={cn('flex flex-col gap-inline-gap pr-(--size-control-sm)', className)} {...props} />;
}

function DrawerFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="drawer-footer" className={cn('mt-auto flex flex-col-reverse gap-inline-gap sm:flex-row sm:flex-wrap sm:justify-end', className)} {...props} />;
}

function DrawerTitle({ className, ...props }: React.ComponentProps<typeof Primitive.Title>) {
  return <Primitive.Title data-slot="drawer-title" className={cn('type-surface-title wrap-break-word', className)} {...props} />;
}

function DrawerDescription({ className, ...props }: React.ComponentProps<typeof Primitive.Description>) {
  return <Primitive.Description data-slot="drawer-description" className={cn('type-body-dense text-muted-foreground wrap-break-word', className)} {...props} />;
}

export { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger };
