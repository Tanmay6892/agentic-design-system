'use client';

// Adapted from shadcn/ui Menubar (MIT). Persistent menus for an editor-like app.
// Shares the DropdownMenu tokens, so the two menus look alike.
import * as React from 'react';
import { Check, ChevronRight, Circle } from 'lucide-react';
import { Menubar as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

const surface = [
  'z-modal min-w-[min(var(--dropdown-menu-min-width),var(--radix-menubar-content-available-width))] max-w-(--radix-menubar-content-available-width) p-(--dropdown-menu-padding)',
  'max-h-(--radix-menubar-content-available-height) overflow-x-hidden overflow-y-auto',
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

// Give it an aria-label.
function Menubar({ className, ...props }: React.ComponentProps<typeof Primitive.Root>) {
  return (
    <Primitive.Root
      data-slot="menubar"
      className={cn('flex w-fit max-w-full flex-wrap items-center gap-(--menubar-padding) rounded-(--menubar-radius) border-(length:--border-width-default) border-border bg-background p-(--menubar-padding)', className)}
      {...props}
    />
  );
}

function MenubarMenu(props: React.ComponentProps<typeof Primitive.Menu>) {
  return <Primitive.Menu {...props} />;
}

function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger
      data-slot="menubar-trigger"
      className={cn('flex min-h-(--menubar-item-height) items-center rounded-(--menubar-radius) px-control-x type-label select-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-disabled:opacity-disabled', className)}
      {...props}
    />
  );
}

function MenubarPortal(props: React.ComponentProps<typeof Primitive.Portal>) {
  return <Primitive.Portal {...props} />;
}

function MenubarContent({ className, align = 'start', sideOffset = 4, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content data-slot="menubar-content" align={align} sideOffset={sideOffset} collisionPadding={8} className={cn(surface, className)} {...props} />
    </Primitive.Portal>
  );
}

function MenubarGroup(props: React.ComponentProps<typeof Primitive.Group>) {
  return <Primitive.Group data-slot="menubar-group" {...props} />;
}

function MenubarItem({ className, inset, variant = 'default', ...props }: React.ComponentProps<typeof Primitive.Item> & { inset?: boolean; variant?: 'default' | 'destructive' }) {
  return (
    <Primitive.Item
      data-slot="menubar-item"
      data-inset={inset || undefined}
      data-variant={variant}
      className={cn(item, 'data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:text-destructive', className)}
      {...props}
    />
  );
}

function MenubarCheckboxItem({ className, children, ...props }: React.ComponentProps<typeof Primitive.CheckboxItem>) {
  return (
    <Primitive.CheckboxItem data-slot="menubar-checkbox-item" className={cn(item, checkable, className)} {...props}>
      <span className={indicator}>
        <Primitive.ItemIndicator>
          <Check aria-hidden="true" />
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.CheckboxItem>
  );
}

function MenubarRadioGroup(props: React.ComponentProps<typeof Primitive.RadioGroup>) {
  return <Primitive.RadioGroup data-slot="menubar-radio-group" {...props} />;
}

function MenubarRadioItem({ className, children, ...props }: React.ComponentProps<typeof Primitive.RadioItem>) {
  return (
    <Primitive.RadioItem data-slot="menubar-radio-item" className={cn(item, checkable, className)} {...props}>
      <span className={indicator}>
        <Primitive.ItemIndicator>
          <Circle aria-hidden="true" className="fill-current" />
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.RadioItem>
  );
}

function MenubarLabel({ className, inset, ...props }: React.ComponentProps<typeof Primitive.Label> & { inset?: boolean }) {
  return (
    <Primitive.Label
      data-slot="menubar-label"
      data-inset={inset || undefined}
      className={cn('px-(--dropdown-menu-item-padding-x) py-inline-gap type-caption text-muted-foreground data-inset:pl-[calc(var(--size-icon)+var(--dropdown-menu-item-padding-x)+var(--spacing-inline-gap))]', className)}
      {...props}
    />
  );
}

function MenubarSeparator({ className, ...props }: React.ComponentProps<typeof Primitive.Separator>) {
  return <Primitive.Separator data-slot="menubar-separator" className={cn('my-(--dropdown-menu-padding) h-(--border-width-default) bg-border', className)} {...props} />;
}

// Shows a key hint. The shortcut itself is the app's job.
function MenubarShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="menubar-shortcut" className={cn('ml-auto pl-stack-gap type-caption text-muted-foreground', className)} {...props} />;
}

function MenubarSub(props: React.ComponentProps<typeof Primitive.Sub>) {
  return <Primitive.Sub {...props} />;
}

function MenubarSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof Primitive.SubTrigger> & { inset?: boolean }) {
  return (
    <Primitive.SubTrigger data-slot="menubar-sub-trigger" data-inset={inset || undefined} className={cn(item, 'data-[state=open]:bg-accent', className)} {...props}>
      {children}
      <ChevronRight aria-hidden="true" className="ml-auto" />
    </Primitive.SubTrigger>
  );
}

function MenubarSubContent({ className, ...props }: React.ComponentProps<typeof Primitive.SubContent>) {
  return <Primitive.SubContent data-slot="menubar-sub-content" collisionPadding={8} className={cn(surface, className)} {...props} />;
}

export {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarPortal,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
};
