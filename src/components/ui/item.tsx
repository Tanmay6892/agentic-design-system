'use client';

// Adapted from shadcn/ui Item (MIT). One row: media, text and actions. Nothing is truncated.
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { cn } from '../../lib/cn';
import { Separator } from './separator';

const InGroup = React.createContext(false);

const itemVariants = cva(
  'group/item flex w-full min-w-0 flex-wrap items-center gap-(--item-gap) rounded-(--item-radius) border-(length:--border-width-default) type-body-dense transition-feedback [a&]:hover:bg-accent [a&]:hover:text-accent-foreground',
  {
    variants: {
      variant: { default: 'border-transparent', outline: 'border-border', muted: 'border-transparent bg-muted' },
      size: { default: 'p-(--item-padding)', xs: 'p-(--item-padding-xs)' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

function ItemGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <InGroup.Provider value>
      <div role="list" data-slot="item-group" className={cn('flex w-full flex-col gap-inline-gap', className)} {...props} />
    </InGroup.Provider>
  );
}

function ItemSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return <Separator data-slot="item-separator" className={cn(className)} {...props} />;
}

function Item({ className, variant = 'default', size = 'default', asChild = false, ...props }: React.ComponentProps<'div'> & VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const inGroup = React.useContext(InGroup);
  const Comp = asChild ? Slot.Root : 'div';
  const row = <Comp data-slot="item" data-variant={variant} data-size={size} role={inGroup && !asChild ? 'listitem' : undefined} className={cn(itemVariants({ variant, size }), className)} {...props} />;
  // a link keeps its own role, so the list item goes around it
  return inGroup && asChild ? <div role="listitem">{row}</div> : row;
}

function ItemMedia({ className, variant = 'default', ...props }: React.ComponentProps<'div'> & { variant?: 'default' | 'icon' | 'image' }) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(
        'flex shrink-0 items-center justify-center group-has-data-[slot=item-description]/item:self-start',
        variant === 'icon' && '[&_svg]:size-(--size-icon)',
        variant === 'image' && 'size-(--item-media-size) overflow-hidden rounded-(--item-radius) [&_img]:size-full [&_img]:object-cover',
        className,
      )}
      {...props}
    />
  );
}

function ItemContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-content" className={cn('flex min-w-0 flex-1 basis-16 flex-col wrap-break-word', className)} {...props} />;
}

function ItemTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-title" className={cn('flex flex-wrap items-center gap-inline-gap type-label', className)} {...props} />;
}

function ItemDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p data-slot="item-description" className={cn('text-muted-foreground [&>a]:underline', className)} {...props} />;
}

function ItemActions({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-actions" className={cn('flex flex-wrap items-center gap-inline-gap', className)} {...props} />;
}

function ItemHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-header" className={cn('flex basis-full flex-wrap items-center justify-between gap-inline-gap', className)} {...props} />;
}

function ItemFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-footer" className={cn('flex basis-full flex-wrap items-center justify-between gap-inline-gap', className)} {...props} />;
}

export { Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader, ItemMedia, ItemSeparator, ItemTitle };
