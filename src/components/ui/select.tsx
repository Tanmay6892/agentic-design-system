'use client';

// Adapted from shadcn/ui Select (MIT). Radix handles keyboard, typeahead and focus.
import * as React from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { Select as SelectPrimitive } from 'radix-ui';
import { cn } from '../../lib/cn';

const Select = SelectPrimitive.Root;

function SelectGroup(props: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue(props: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

const sizes = {
  sm: 'h-(--size-control-sm)',
  default: 'h-(--select-height)',
  lg: 'h-(--size-control-lg)',
};

function SelectTrigger({ className, size = 'default', children, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger> & { size?: keyof typeof sizes }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        'flex w-full min-w-0 items-center justify-between gap-inline-gap px-(--select-padding-x) type-body-dense text-left',
        'rounded-(--select-radius) border-(length:--border-width-default) border-input bg-background text-foreground transition-feedback',
        'data-placeholder:text-muted-foreground enabled:hover:border-muted-foreground aria-invalid:border-destructive aria-invalid:enabled:hover:border-destructive',
        'disabled:cursor-not-allowed disabled:opacity-disabled *:data-[slot=select-value]:truncate',
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown aria-hidden="true" className="size-icon shrink-0 text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position="popper"
        sideOffset={4}
        className={cn(
          // same layer as dialogs: portalled later, so it opens above the dialog that holds its trigger
          'z-modal overflow-hidden min-w-(--radix-select-trigger-width) max-w-[calc(100vw-2*var(--select-padding-x))]',
          'max-h-[min(var(--select-max-height),var(--radix-select-content-available-height))]',
          'rounded-(--select-radius) border-(length:--border-width-default) border-border bg-popover text-popover-foreground shadow-lg',
          className,
        )}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="flex justify-center"><ChevronUp aria-hidden="true" className="size-icon" /></SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport className="p-(--select-content-padding)">{children}</SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="flex justify-center"><ChevronDown aria-hidden="true" className="size-icon" /></SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return <SelectPrimitive.Label data-slot="select-label" className={cn('type-caption text-muted-foreground px-(--select-padding-x) py-(--select-content-padding)', className)} {...props} />;
}

function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        'relative flex min-h-(--select-item-height) cursor-default select-none items-center rounded-(--select-radius) px-(--select-padding-x) pr-(--size-control-sm) type-body-dense',
        // inside a scrolling list an outer focus ring would be clipped
        'data-highlighted:bg-accent data-highlighted:text-accent-foreground focus-visible:-outline-offset-2',
        'data-disabled:pointer-events-none data-disabled:opacity-disabled',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-(--select-padding-x)">
        <Check aria-hidden="true" className="size-icon" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return <SelectPrimitive.Separator data-slot="select-separator" className={cn('my-(--select-content-padding) border-t-(length:--border-width-default) border-border', className)} {...props} />;
}

export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue };
