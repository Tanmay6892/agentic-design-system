'use client';

// Adapted from shadcn/ui DropdownMenu (MIT). Actions and options behind one button.
import * as React from 'react';
import { Check, ChevronRight, Circle } from 'lucide-react';
import { DropdownMenu as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

const surface = [
  'z-modal min-w-[min(var(--dropdown-menu-min-width),var(--radix-dropdown-menu-content-available-width))] max-w-(--radix-dropdown-menu-content-available-width) p-(--dropdown-menu-padding)',
  'max-h-(--radix-dropdown-menu-content-available-height) overflow-x-hidden overflow-y-auto',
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

function DropdownMenu(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root {...props} />;
}

function DropdownMenuTrigger(props: React.ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuPortal(props: React.ComponentProps<typeof Primitive.Portal>) {
  return <Primitive.Portal {...props} />;
}

function DropdownMenuContent({ className, align = 'start', sideOffset = 4, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content data-slot="dropdown-menu-content" align={align} sideOffset={sideOffset} collisionPadding={8} className={cn(surface, className)} {...props} />
    </Primitive.Portal>
  );
}

function DropdownMenuGroup(props: React.ComponentProps<typeof Primitive.Group>) {
  return <Primitive.Group data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuItem({ className, inset, variant = 'default', ...props }: React.ComponentProps<typeof Primitive.Item> & { inset?: boolean; variant?: 'default' | 'destructive' }) {
  return (
    <Primitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset || undefined}
      data-variant={variant}
      className={cn(item, 'data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:text-destructive', className)}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({ className, children, ...props }: React.ComponentProps<typeof Primitive.CheckboxItem>) {
  return (
    <Primitive.CheckboxItem data-slot="dropdown-menu-checkbox-item" className={cn(item, checkable, className)} {...props}>
      <span className={indicator}>
        <Primitive.ItemIndicator>
          <Check aria-hidden="true" />
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup(props: React.ComponentProps<typeof Primitive.RadioGroup>) {
  return <Primitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

function DropdownMenuRadioItem({ className, children, ...props }: React.ComponentProps<typeof Primitive.RadioItem>) {
  return (
    <Primitive.RadioItem data-slot="dropdown-menu-radio-item" className={cn(item, checkable, className)} {...props}>
      <span className={indicator}>
        <Primitive.ItemIndicator>
          <Circle aria-hidden="true" className="fill-current" />
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.RadioItem>
  );
}

function DropdownMenuLabel({ className, inset, ...props }: React.ComponentProps<typeof Primitive.Label> & { inset?: boolean }) {
  return (
    <Primitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset || undefined}
      className={cn('px-(--dropdown-menu-item-padding-x) py-inline-gap type-caption text-muted-foreground data-inset:pl-[calc(var(--size-icon)+var(--dropdown-menu-item-padding-x)+var(--spacing-inline-gap))]', className)}
      {...props}
    />
  );
}

function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof Primitive.Separator>) {
  return <Primitive.Separator data-slot="dropdown-menu-separator" className={cn('my-(--dropdown-menu-padding) h-(--border-width-default) bg-border', className)} {...props} />;
}

// Shows a key hint. The shortcut itself is the app's job.
function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="dropdown-menu-shortcut" className={cn('ml-auto pl-stack-gap type-caption text-muted-foreground', className)} {...props} />;
}

function DropdownMenuSub(props: React.ComponentProps<typeof Primitive.Sub>) {
  return <Primitive.Sub {...props} />;
}

function DropdownMenuSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof Primitive.SubTrigger> & { inset?: boolean }) {
  return (
    <Primitive.SubTrigger data-slot="dropdown-menu-sub-trigger" data-inset={inset || undefined} className={cn(item, 'data-[state=open]:bg-accent', className)} {...props}>
      {children}
      <ChevronRight aria-hidden="true" className="ml-auto" />
    </Primitive.SubTrigger>
  );
}

function DropdownMenuSubContent({ className, ...props }: React.ComponentProps<typeof Primitive.SubContent>) {
  return <Primitive.SubContent data-slot="dropdown-menu-sub-content" collisionPadding={8} className={cn(surface, className)} {...props} />;
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
};
