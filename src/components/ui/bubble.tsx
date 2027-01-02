// Adapted from shadcn/ui Bubble (MIT). The surface around what was said.
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { cn } from '../../lib/cn';

const bubbleVariants = cva(
  'group/bubble relative flex w-fit max-w-4/5 min-w-0 flex-col gap-(--bubble-gap) group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full',
  {
    variants: {
      variant: {
        default: '*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground [&>:is(button,a)[data-slot=bubble-content]:hover]:bg-primary-hover',
        secondary: '*:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-foreground [&>:is(button,a)[data-slot=bubble-content]:hover]:bg-secondary-hover',
        muted: '*:data-[slot=bubble-content]:bg-muted [&>:is(button,a)[data-slot=bubble-content]:hover]:bg-secondary-hover',
        // tinted is the agent colour: use it for machine-written replies only
        tinted: '*:data-[slot=bubble-content]:bg-agent-muted *:data-[slot=bubble-content]:text-agent-muted-foreground',
        outline: '*:data-[slot=bubble-content]:border-border *:data-[slot=bubble-content]:bg-background [&>:is(button,a)[data-slot=bubble-content]:hover]:bg-muted',
        ghost: '*:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:border-0 *:data-[slot=bubble-content]:p-0 [&>:is(button,a)[data-slot=bubble-content]:hover]:bg-muted',
        destructive: '*:data-[slot=bubble-content]:border-destructive *:data-[slot=bubble-content]:bg-card *:data-[slot=bubble-content]:text-destructive',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

function BubbleGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="bubble-group" className={cn('flex min-w-0 flex-col gap-(--bubble-gap)', className)} {...props} />;
}

function Bubble({ variant = 'default', align = 'start', className, ...props }: React.ComponentProps<'div'> & VariantProps<typeof bubbleVariants> & { align?: 'start' | 'end' }) {
  return <div data-slot="bubble" data-variant={variant} data-align={align} className={cn(bubbleVariants({ variant }), className)} {...props} />;
}

function BubbleContent({ asChild = false, className, ...props }: React.ComponentProps<'div'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'div';
  return (
    <Comp
      data-slot="bubble-content"
      className={cn(
        'w-fit max-w-full min-w-0 rounded-(--bubble-radius) border-(length:--border-width-default) border-transparent px-(--bubble-padding-x) py-(--bubble-padding-y) type-body-dense wrap-break-word group-data-[align=end]/bubble:self-end [button]:cursor-pointer [button]:text-left [button,a]:transition-feedback',
        className,
      )}
      {...props}
    />
  );
}

function BubbleReactions({ side = 'bottom', align = 'end', className, ...props }: React.ComponentProps<'div'> & { align?: 'start' | 'end'; side?: 'top' | 'bottom' }) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(
        'absolute z-sticky flex w-fit shrink-0 items-center justify-center gap-inline-gap rounded-full border-(length:--border-width-focus) border-card bg-muted px-inline-gap type-caption text-foreground',
        side === 'top' ? 'top-0 -translate-y-3/4' : 'bottom-0 translate-y-3/4',
        align === 'start' ? 'left-(--bubble-padding-x)' : 'right-(--bubble-padding-x)',
        className,
      )}
      {...props}
    />
  );
}

export { Bubble, BubbleContent, BubbleGroup, BubbleReactions, bubbleVariants };
