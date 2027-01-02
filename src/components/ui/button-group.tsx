'use client';

// Adapted from shadcn/ui ButtonGroup (MIT). Related actions joined into one control.
import * as React from 'react';
import { Slot } from 'radix-ui';
import { cn } from '../../lib/cn';
import { Separator } from './separator';

const orientations = {
  horizontal: '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none',
  vertical: 'flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none',
};

// Give the group an aria-label.
function ButtonGroup({ className, orientation = 'horizontal', ...props }: React.ComponentProps<'div'> & { orientation?: keyof typeof orientations }) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(
        'flex w-fit max-w-full items-stretch has-[>[data-slot=button-group]]:gap-(--button-group-gap) [&>*]:min-w-0 [&>*]:shrink [&>*:focus-visible]:relative [&>*:focus-visible]:z-sticky [&>input]:flex-1',
        orientations[orientation],
        className,
      )}
      {...props}
    />
  );
}

function ButtonGroupText({ className, asChild = false, ...props }: React.ComponentProps<'div'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'div';
  return (
    <Comp
      data-slot="button-group-text"
      className={cn('flex items-center gap-inline-gap rounded-(--button-radius) border-(length:--border-width-default) border-input bg-muted px-(--button-padding-x) type-label [&_svg]:size-(--size-icon)', className)}
      {...props}
    />
  );
}

// Divides filled buttons, which have no visible border of their own.
function ButtonGroupSeparator({ className, orientation = 'vertical', ...props }: React.ComponentProps<typeof Separator>) {
  return <Separator data-slot="button-group-separator" orientation={orientation} className={cn('bg-input', className)} {...props} />;
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText };
