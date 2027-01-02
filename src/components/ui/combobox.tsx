'use client';

// Adapted from shadcn/ui Combobox (MIT), built on Base UI. A field that filters a list as you type.
import * as React from 'react';
import { Combobox as Primitive } from '@base-ui/react/combobox';
import { Check, ChevronDown, X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from './input-group';

const Combobox = Primitive.Root;

function ComboboxValue(props: React.ComponentProps<typeof Primitive.Value>) {
  return <Primitive.Value {...props} />;
}

function ComboboxCollection(props: React.ComponentProps<typeof Primitive.Collection>) {
  return <Primitive.Collection {...props} />;
}

function ComboboxTrigger({ className, children, ...props }: React.ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger data-slot="combobox-trigger" className={className} {...props}>
      {children}
      <ChevronDown aria-hidden="true" className="size-icon shrink-0 text-muted-foreground" />
    </Primitive.Trigger>
  );
}

function ComboboxInput({ className, children, disabled = false, showTrigger = true, showClear = false, ...props }: Omit<React.ComponentProps<typeof Primitive.Input>, 'className'> & { className?: string; showTrigger?: boolean; showClear?: boolean }) {
  return (
    // the Base UI wrapper makes the list take the width of the whole field, not just its text box
    <Primitive.InputGroup render={<InputGroup className={cn('flex-nowrap', className)} />}>
      <Primitive.Input data-combobox="" disabled={disabled} render={<InputGroupInput />} {...props} />
      {(showTrigger || showClear) && (
        <InputGroupAddon align="inline-end" className="flex-nowrap">
          {showClear && (
            <Primitive.Clear data-slot="combobox-clear" disabled={disabled} aria-label="Clear" render={<InputGroupButton size="icon-xs" />}>
              <X aria-hidden="true" />
            </Primitive.Clear>
          )}
          {showTrigger && <ComboboxTrigger disabled={disabled} aria-label="Show options" render={<InputGroupButton size="icon-xs" />} />}
        </InputGroupAddon>
      )}
      {children}
    </Primitive.InputGroup>
  );
}

type Place = Pick<React.ComponentProps<typeof Primitive.Positioner>, 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'anchor'>;

function ComboboxContent({ className, side = 'bottom', sideOffset = 4, align = 'start', alignOffset = 0, anchor, ...props }: Omit<React.ComponentProps<typeof Primitive.Popup>, 'className'> & Place & { className?: string }) {
  return (
    <Primitive.Portal>
      <Primitive.Positioner side={side} sideOffset={sideOffset} align={align} alignOffset={alignOffset} anchor={anchor} className="z-modal">
        <Primitive.Popup
          data-slot="combobox-content"
          className={cn(
            // a modal Radix dialog turns pointer events off outside itself, this list included
            'pointer-events-auto flex max-h-[min(var(--combobox-max-height),var(--available-height))] w-(--anchor-width) min-w-[min(var(--size-chip-min),var(--available-width))] max-w-(--available-width) flex-col overflow-hidden',
            'rounded-(--combobox-radius) border-(length:--border-width-default) border-border bg-popover text-popover-foreground shadow-lg',
            className,
          )}
          {...props}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

function ComboboxList({ className, ...props }: Omit<React.ComponentProps<typeof Primitive.List>, 'className'> & { className?: string }) {
  return <Primitive.List data-slot="combobox-list" className={cn('min-h-0 overflow-y-auto overscroll-contain p-(--combobox-padding) data-empty:p-0', className)} {...props} />;
}

function ComboboxItem({ className, children, ...props }: Omit<React.ComponentProps<typeof Primitive.Item>, 'className'> & { className?: string }) {
  return (
    <Primitive.Item
      data-slot="combobox-item"
      className={cn(
        'relative flex min-h-(--combobox-item-height) cursor-default select-none items-center gap-inline-gap rounded-(--combobox-radius) py-inline-gap pr-(--size-control-sm) pl-control-y type-body-dense wrap-break-word',
        // focus stays in the field, so the highlight is the only cursor
        'data-highlighted:bg-accent data-highlighted:text-accent-foreground forced-colors:data-highlighted:outline-(length:--border-width-focus) forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight] forced-colors:data-highlighted:outline-solid',
        'data-disabled:pointer-events-none data-disabled:opacity-disabled [&_svg]:size-(--size-icon) [&_svg]:shrink-0',
        className,
      )}
      {...props}
    >
      {children}
      <Primitive.ItemIndicator render={<span className="absolute right-control-y flex" />}>
        <Check aria-hidden="true" />
      </Primitive.ItemIndicator>
    </Primitive.Item>
  );
}

function ComboboxGroup({ className, ...props }: Omit<React.ComponentProps<typeof Primitive.Group>, 'className'> & { className?: string }) {
  return <Primitive.Group data-slot="combobox-group" className={className} {...props} />;
}

function ComboboxLabel({ className, ...props }: Omit<React.ComponentProps<typeof Primitive.GroupLabel>, 'className'> & { className?: string }) {
  return <Primitive.GroupLabel data-slot="combobox-label" className={cn('type-caption px-control-y py-inline-gap text-muted-foreground', className)} {...props} />;
}

// stays mounted so screen readers hear it appear; it takes no room until it has text
function ComboboxEmpty({ className, ...props }: Omit<React.ComponentProps<typeof Primitive.Empty>, 'className'> & { className?: string }) {
  return <Primitive.Empty data-slot="combobox-empty" className={cn('type-body-dense text-center text-muted-foreground not-empty:p-control-y', className)} {...props} />;
}

function ComboboxSeparator({ className, ...props }: Omit<React.ComponentProps<typeof Primitive.Separator>, 'className'> & { className?: string }) {
  return <Primitive.Separator data-slot="combobox-separator" className={cn('my-(--combobox-padding) h-(--border-width-default) bg-border', className)} {...props} />;
}

function ComboboxChips({ className, ...props }: Omit<React.ComponentProps<typeof Primitive.Chips>, 'className'> & React.RefAttributes<HTMLDivElement> & { className?: string }) {
  return (
    <Primitive.Chips
      data-slot="combobox-chips"
      className={cn(
        'flex min-h-(--input-group-height) w-full flex-wrap items-center gap-inline-gap rounded-(--combobox-radius) border-(length:--border-width-default) border-input bg-background p-(--combobox-padding) type-body-dense transition-feedback',
        'has-[input:focus-visible]:outline-(length:--border-width-focus) has-[input:focus-visible]:outline-offset-(--border-width-focus-offset) has-[input:focus-visible]:outline-ring has-[input:focus-visible]:outline-solid',
        'has-[[aria-invalid=true]]:border-destructive has-[input:disabled]:opacity-disabled',
        className,
      )}
      {...props}
    />
  );
}

function ComboboxChip({ className, children, showRemove = true, removeLabel, ...props }: Omit<React.ComponentProps<typeof Primitive.Chip>, 'className'> & { className?: string; showRemove?: boolean; /** Names the remove button, e.g. "Remove April". */ removeLabel?: string }) {
  return (
    <Primitive.Chip
      data-slot="combobox-chip"
      className={cn('flex min-h-(--combobox-chip-height) max-w-full items-center gap-inline-gap rounded-(--combobox-radius) bg-muted pl-control-y type-caption text-foreground wrap-break-word forced-colors:border-(length:--border-width-default)', !showRemove && 'pr-control-y', className)}
      {...props}
    >
      {children}
      {showRemove && (
        <Primitive.ChipRemove data-slot="combobox-chip-remove" aria-label={removeLabel ?? (typeof children === 'string' ? `Remove ${children}` : 'Remove')} render={<InputGroupButton size="icon-xs" />}>
          <X aria-hidden="true" />
        </Primitive.ChipRemove>
      )}
    </Primitive.Chip>
  );
}

function ComboboxChipsInput({ className, ...props }: Omit<React.ComponentProps<typeof Primitive.Input>, 'className'> & { className?: string }) {
  return <Primitive.Input data-slot="combobox-chip-input" data-combobox="" className={cn('min-w-[min(var(--size-chip-min),100%)] min-h-(--size-target-min) flex-1 border-0 bg-transparent px-inline-gap type-body md:type-body-dense placeholder:text-muted-foreground focus-visible:outline-hidden!', className)} {...props} />;
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}

export {
  Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxCollection, ComboboxContent, ComboboxEmpty,
  ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxList, ComboboxSeparator, ComboboxTrigger, ComboboxValue, useComboboxAnchor,
};
