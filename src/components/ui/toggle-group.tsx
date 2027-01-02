'use client';

// Adapted from shadcn/ui ToggleGroup (MIT). One choice or several from a short set. Give the group an aria-label.
import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { ToggleGroup as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';
import { toggleVariants } from './toggle-variants';

type Look = VariantProps<typeof toggleVariants> & { joined?: boolean };
const GroupLook = React.createContext<Look>({});

// `joined` removes the gap so the items read as one control.
function ToggleGroup({ className, variant, size, joined = false, orientation = 'horizontal', children, ...props }: React.ComponentProps<typeof Primitive.Root> & Look) {
  return (
    <Primitive.Root
      data-slot="toggle-group"
      data-joined={joined || undefined}
      orientation={orientation}
      className={cn('group/toggle-group flex w-fit max-w-full items-stretch', joined ? 'gap-0' : 'flex-wrap gap-inline-gap', orientation === 'vertical' && 'flex-col', className)}
      {...props}
    >
      <GroupLook.Provider value={{ variant, size, joined }}>{children}</GroupLook.Provider>
    </Primitive.Root>
  );
}

function ToggleGroupItem({ className, variant, size, ...props }: React.ComponentProps<typeof Primitive.Item> & VariantProps<typeof toggleVariants>) {
  const group = React.useContext(GroupLook);
  return (
    <Primitive.Item
      data-slot="toggle-group-item"
      className={cn(
        toggleVariants({ variant: group.variant ?? variant, size: group.size ?? size }),
        'focus-visible:relative focus-visible:z-sticky',
        group.joined && [
          'min-w-0 rounded-none',
          'group-data-[orientation=horizontal]/toggle-group:first:rounded-l-(--toggle-radius) group-data-[orientation=horizontal]/toggle-group:last:rounded-r-(--toggle-radius) group-data-[orientation=horizontal]/toggle-group:not-first:border-l-0',
          'group-data-[orientation=vertical]/toggle-group:first:rounded-t-(--toggle-radius) group-data-[orientation=vertical]/toggle-group:last:rounded-b-(--toggle-radius) group-data-[orientation=vertical]/toggle-group:not-first:border-t-0',
        ],
        className,
      )}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
