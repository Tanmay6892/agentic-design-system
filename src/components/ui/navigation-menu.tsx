'use client';

// Adapted from shadcn/ui NavigationMenu (MIT). Top level links, some opening a panel of more links.
import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { NavigationMenu as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

const control = 'inline-flex min-h-(--navigation-menu-item-height) items-center gap-inline-gap rounded-(--navigation-menu-radius) px-control-x type-label transition-feedback hover:bg-accent hover:text-accent-foreground';

// Give it an aria-label. Panels open under the bar's left edge.
function NavigationMenu({ className, ...props }: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="navigation-menu" className={cn('relative w-fit max-w-full', className)} {...props} />;
}

function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof Primitive.List>) {
  return <Primitive.List data-slot="navigation-menu-list" className={cn('flex flex-wrap items-center gap-inline-gap', className)} {...props} />;
}

function NavigationMenuItem(props: React.ComponentProps<typeof Primitive.Item>) {
  return <Primitive.Item data-slot="navigation-menu-item" {...props} />;
}

function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger data-slot="navigation-menu-trigger" className={cn(control, 'group/trigger data-[state=open]:bg-accent data-[state=open]:text-accent-foreground', className)} {...props}>
      {children}
      <ChevronDown aria-hidden="true" className="size-(--size-icon) transition-feedback group-data-[state=open]/trigger:rotate-180 motion-reduce:transition-none" />
    </Primitive.Trigger>
  );
}

function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        'absolute top-full left-0 z-modal mt-inline-gap w-[min(var(--navigation-menu-width),calc(100vw-2*var(--spacing-surface-padding)))] p-(--navigation-menu-padding)',
        'rounded-(--navigation-menu-radius) border-(length:--border-width-default) border-border bg-popover text-popover-foreground shadow-md transition-enter starting:opacity-0',
        className,
      )}
      {...props}
    />
  );
}

// Pass `active` on the link for the current page.
function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof Primitive.Link>) {
  return <Primitive.Link data-slot="navigation-menu-link" className={cn(control, 'data-active:bg-accent data-active:underline data-active:text-accent-foreground', className)} {...props} />;
}

export { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger };
