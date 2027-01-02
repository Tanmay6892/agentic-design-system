'use client';

// Adapted from shadcn/ui Tabs (MIT). Radix handles arrow keys, roving focus and panel wiring.
import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { cn } from '../../lib/cn';
import { tabsListVariants } from './tabs-variants';

function Tabs({ className, orientation = 'horizontal', ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      className={cn('group/tabs flex min-w-0 gap-(--tabs-gap)', orientation === 'horizontal' ? 'flex-col' : 'flex-row flex-wrap items-start', className)}
      {...props}
    />
  );
}

function TabsList({ className, variant = 'default', ...props }: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
  return <TabsPrimitive.List data-slot="tabs-list" data-variant={variant} className={cn(tabsListVariants({ variant }), className)} {...props} />;
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        'inline-flex min-h-(--tabs-height) max-w-full items-center justify-center gap-inline-gap px-(--tabs-padding-x) text-center type-label',
        'text-muted-foreground transition-feedback enabled:hover:text-foreground disabled:cursor-not-allowed disabled:opacity-disabled',
        '[&_svg]:size-(--size-icon) [&_svg]:shrink-0 data-[state=active]:text-foreground',
        'border-(length:--border-width-default) border-transparent',
        // default: the selected tab gets a surface and an edge, not only a colour
        'group-data-[variant=default]/tabs-list:rounded-(--tabs-radius) group-data-[variant=default]/tabs-list:data-[state=active]:border-input group-data-[variant=default]/tabs-list:data-[state=active]:bg-background',
        // line: a 2px rule on the side that faces the panel
        'group-data-[variant=line]/tabs-list:group-data-[orientation=horizontal]/tabs:border-b-(length:--tabs-indicator) group-data-[variant=line]/tabs-list:group-data-[orientation=horizontal]/tabs:data-[state=active]:border-b-primary',
        'group-data-[variant=line]/tabs-list:group-data-[orientation=vertical]/tabs:border-r-(length:--tabs-indicator) group-data-[variant=line]/tabs-list:group-data-[orientation=vertical]/tabs:data-[state=active]:border-r-primary',
        // high contrast drops author colours, so say which tab is selected with system colours
        'forced-colors:data-[state=inactive]:border-[Canvas] forced-colors:data-[state=active]:forced-color-adjust-none forced-colors:data-[state=active]:bg-[Highlight]! forced-colors:data-[state=active]:text-[HighlightText]! forced-colors:focus-visible:outline-[CanvasText]',
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn('min-w-0 grow basis-0 type-body-dense group-data-[orientation=vertical]/tabs:basis-3xs', className)} {...props} />;
}

export { Tabs, TabsContent, TabsList, TabsTrigger, tabsListVariants };
