'use client';

// Adapted from shadcn/ui Command (MIT), built on cmdk. Type to filter, arrows to move, Enter to run.
import * as React from 'react';
import { Command as Primitive } from 'cmdk';
import { Search } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './dialog';

// `label` names the search field for assistive tech.
function Command({ className, ...props }: React.ComponentProps<typeof Primitive>) {
  return (
    <Primitive
      data-slot="command"
      className={cn('flex w-full flex-col overflow-hidden rounded-(--command-radius) border-(length:--border-width-default) border-border bg-popover p-(--command-padding) text-popover-foreground', className)}
      {...props}
    />
  );
}

type CommandDialogProps = React.ComponentProps<typeof Dialog> & { title?: string; description?: string; className?: string; label?: string };

function CommandDialog({ title = 'Command menu', description = 'Search for a command to run.', label, children, className, ...props }: CommandDialogProps) {
  // Often opened by a shortcut with no trigger, so put focus back where it was.
  const opener = React.useRef<HTMLElement | null>(null);
  return (
    <Dialog {...props}>
      <DialogContent
        showCloseButton={false}
        className={cn('gap-0 overflow-hidden p-0', className)}
        onOpenAutoFocus={() => {
          opener.current = document.activeElement as HTMLElement | null;
        }}
        onCloseAutoFocus={(event) => {
          if (!opener.current?.isConnected) return;
          event.preventDefault();
          opener.current.focus();
        }}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>
        <Command label={label ?? title} className="border-0">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

function CommandInput({ className, ...props }: React.ComponentProps<typeof Primitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="relative p-(--command-padding)">
      <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-[calc(var(--command-padding)+var(--spacing-control-y)+var(--command-padding))] size-(--size-icon) -translate-y-1/2 text-muted-foreground" />
      <Primitive.Input
        data-slot="command-input"
        className={cn(
          'min-h-(--command-item-height) w-full min-w-0 rounded-(--radius-control) border-(length:--border-width-default) border-input bg-background type-body-dense',
          'pr-control-x pl-[calc(var(--size-icon)+var(--spacing-control-y)*2+var(--command-padding))] placeholder:text-muted-foreground disabled:opacity-disabled',
          className,
        )}
        {...props}
      />
    </div>
  );
}

function CommandList({ className, ...props }: React.ComponentProps<typeof Primitive.List>) {
  return <Primitive.List data-slot="command-list" className={cn('max-h-(--command-list-max-height) overflow-x-hidden overflow-y-auto', className)} {...props} />;
}

function CommandEmpty({ className, children, ...props }: React.ComponentProps<typeof Primitive.Empty>) {
  return (
    <Primitive.Empty data-slot="command-empty" className={cn('p-stack-gap text-center type-body-dense text-muted-foreground', className)} {...props}>
      {/* A listbox needs an option: without one the message can be skipped by assistive technology. */}
      <div role="option" aria-disabled="true" aria-selected="false">{children}</div>
    </Primitive.Empty>
  );
}

function CommandLoading({ className, ...props }: React.ComponentProps<typeof Primitive.Loading>) {
  return <Primitive.Loading data-slot="command-loading" className={cn('p-stack-gap text-center type-body-dense text-muted-foreground', className)} {...props} />;
}

function CommandGroup({ className, ...props }: React.ComponentProps<typeof Primitive.Group>) {
  return (
    <Primitive.Group
      data-slot="command-group"
      className={cn('p-(--command-padding) **:[[cmdk-group-heading]]:px-control-y **:[[cmdk-group-heading]]:py-inline-gap **:[[cmdk-group-heading]]:type-caption **:[[cmdk-group-heading]]:text-muted-foreground', className)}
      {...props}
    />
  );
}

function CommandSeparator({ className, ...props }: React.ComponentProps<typeof Primitive.Separator>) {
  return <Primitive.Separator data-slot="command-separator" aria-hidden="true" className={cn('h-(--border-width-default) bg-border', className)} {...props} />;
}

function CommandItem({ className, ...props }: React.ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      data-slot="command-item"
      className={cn(
        'flex min-h-(--command-item-height) cursor-default items-center gap-inline-gap rounded-(--radius-control) px-control-y py-inline-gap type-body-dense select-none wrap-break-word',
        // focus stays in the input, so the current result draws its own ring
        'data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[selected=true]:outline-(length:--border-width-focus) data-[selected=true]:-outline-offset-2 data-[selected=true]:outline-ring data-[selected=true]:outline-solid',
        'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-disabled [&_svg]:pointer-events-none [&_svg]:size-(--size-icon) [&_svg]:shrink-0',
        className,
      )}
      {...props}
    />
  );
}

function CommandShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="command-shortcut" className={cn('ml-auto pl-stack-gap type-caption text-muted-foreground', className)} {...props} />;
}

export { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandLoading, CommandSeparator, CommandShortcut };
