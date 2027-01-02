'use client';

// Adapted from shadcn/ui ContextMenu (MIT). Shortcuts to actions that are also available elsewhere.
// Shares the DropdownMenu tokens, so the two menus look alike.
import * as React from 'react';
import { Check, ChevronRight, Circle } from 'lucide-react';
import { ContextMenu as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

const surface = [
  'z-modal min-w-[min(var(--dropdown-menu-min-width),var(--radix-context-menu-content-available-width))] max-w-(--radix-context-menu-content-available-width) p-(--dropdown-menu-padding)',
  'max-h-(--radix-context-menu-content-available-height) overflow-x-hidden overflow-y-auto',
  'rounded-(--dropdown-menu-radius) border-(length:--border-width-default) border-border bg-popover text-popover-foreground shadow-md',
  'transition-enter starting:opacity-0',
];
const item = [
  'relative flex min-h-(--dropdown-menu-item-height) cursor-default items-center gap-inline-gap px-(--dropdown-menu-item-padding-x) py-inline-gap',
  'rounded-(--dropdown-menu-radius) type-body-dense select-none wrap-break-word',
  'focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-disabled',
  'data-inset:pl-[calc(var(--size-icon)+var(--dropdown-menu-item-padding-x)+var(--spacing-inline-gap))]',
  '[&_svg]:pointer-events-none [&_svg]:size-(--size-icon) [&_svg]:shrink-0',
];
const indicator = 'absolute left-(--dropdown-menu-item-padding-x) flex size-(--size-icon) items-center justify-center';
const checkable = 'pl-[calc(var(--size-icon)+var(--dropdown-menu-item-padding-x)+var(--spacing-inline-gap))]';

function ContextMenu(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root {...props} />;
}

// Opens on right click, long press, or Shift+F10 when focused. Make the target focusable.
function ContextMenuTrigger({ className, ...props }: React.ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="context-menu-trigger" className={cn('select-none', className)} {...props} />;
}

function ContextMenuPortal(props: React.ComponentProps<typeof Primitive.Portal>) {
  return <Primitive.Portal {...props} />;
}

function ContextMenuContent({ className, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content data-slot="context-menu-content" collisionPadding={8} className={cn(surface, className)} {...props} />
    </Primitive.Portal>
  );
}

function ContextMenuGroup(props: React.ComponentProps<typeof Primitive.Group>) {
  return <Primitive.Group data-slot="context-menu-group" {...props} />;
}

function ContextMenuItem({ className, inset, variant = 'default', ...props }: React.ComponentProps<typeof Primitive.Item> & { inset?: boolean; variant?: 'default' | 'destructive' }) {
  return (
    <Primitive.Item
      data-slot="context-menu-item"
      data-inset={inset || undefined}
      data-variant={variant}
      className={cn(item, 'data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:text-destructive', className)}
      {...props}
    />
  );
}

function ContextMenuCheckboxItem({ className, children, ...props }: React.ComponentProps<typeof Primitive.CheckboxItem>) {
  return (
    <Primitive.CheckboxItem data-slot="context-menu-checkbox-item" className={cn(item, checkable, className)} {...props}>
      <span className={indicator}>
        <Primitive.ItemIndicator>
          <Check aria-hidden="true" />
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.CheckboxItem>
  );
}

function ContextMenuRadioGroup(props: React.ComponentProps<typeof Primitive.RadioGroup>) {
  return <Primitive.RadioGroup data-slot="context-menu-radio-group" {...props} />;
}

function ContextMenuRadioItem({ className, children, ...props }: React.ComponentProps<typeof Primitive.RadioItem>) {
  return (
    <Primitive.RadioItem data-slot="context-menu-radio-item" className={cn(item, checkable, className)} {...props}>
      <span className={indicator}>
        <Primitive.ItemIndicator>
          <Circle aria-hidden="true" className="fill-current" />
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.RadioItem>
  );
}

function ContextMenuLabel({ className, inset, ...props }: React.ComponentProps<typeof Primitive.Label> & { inset?: boolean }) {
  return (
    <Primitive.Label
      data-slot="context-menu-label"
      data-inset={inset || undefined}
      className={cn('px-(--dropdown-menu-item-padding-x) py-inline-gap type-caption text-muted-foreground data-inset:pl-[calc(var(--size-icon)+var(--dropdown-menu-item-padding-x)+var(--spacing-inline-gap))]', className)}
      {...props}
    />
  );
}

function ContextMenuSeparator({ className, ...props }: React.ComponentProps<typeof Primitive.Separator>) {
  return <Primitive.Separator data-slot="context-menu-separator" className={cn('my-(--dropdown-menu-padding) h-(--border-width-default) bg-border', className)} {...props} />;
}

// Shows a key hint. The shortcut itself is the app's job.
function ContextMenuShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="context-menu-shortcut" className={cn('ml-auto pl-stack-gap type-caption text-muted-foreground', className)} {...props} />;
}

function ContextMenuSub(props: React.ComponentProps<typeof Primitive.Sub>) {
  return <Primitive.Sub {...props} />;
}

function ContextMenuSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof Primitive.SubTrigger> & { inset?: boolean }) {
  return (
    <Primitive.SubTrigger data-slot="context-menu-sub-trigger" data-inset={inset || undefined} className={cn(item, 'data-[state=open]:bg-accent', className)} {...props}>
      {children}
      <ChevronRight aria-hidden="true" className="ml-auto" />
    </Primitive.SubTrigger>
  );
}

function ContextMenuSubContent({ className, ...props }: React.ComponentProps<typeof Primitive.SubContent>) {
  return <Primitive.SubContent data-slot="context-menu-sub-content" collisionPadding={8} className={cn(surface, className)} {...props} />;
}

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
};
