'use client';

// Adapted from shadcn/ui Trace (MIT): the steps an agent takes, for reasoning, tool calls and sources.
import * as React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible';

// Applied to a link or trigger that wraps a line, so it reads as one control.
const control = 'max-w-full min-w-0 rounded-(--trace-radius) text-left';

function Trace({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="trace"
      className={cn(
        'flex w-full min-w-0 flex-col gap-(--trace-gap)',
        '*:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:rounded-(--trace-radius)',
        className,
      )}
      {...props}
    />
  );
}

function TraceLine({ className, status, ...props }: React.ComponentProps<'span'> & { status?: 'running' | 'error' | 'pending' }) {
  return (
    <span
      data-slot="trace-line"
      data-status={status}
      className={cn(
        'flex w-fit max-w-full min-w-0 min-h-(--trace-row-height) flex-wrap items-center gap-(--trace-gap) type-body-dense text-muted-foreground transition-feedback',
        'in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-foreground',
        'data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive',
        'data-[status=running]:text-foreground data-[status=running]:*:data-[slot=trace-icon]:text-agent',
        className,
      )}
      {...props}
    />
  );
}

function TraceIcon({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="trace-icon" aria-hidden="true" className={cn('flex size-(--trace-icon-size) shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:size-full', className)} {...props} />;
}

// Wraps rather than truncates, so nothing is cut off at narrow widths or large text.
function TraceTitle({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="trace-title" className={cn('max-w-max min-w-0 grow basis-16 wrap-break-word', className)} {...props} />;
}

function TraceDescription({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="trace-description" className={cn('min-w-0 wrap-break-word type-caption text-muted-foreground tabular-nums', className)} {...props} />;
}

function TraceCollapsible({ className, ...props }: Omit<React.ComponentProps<typeof Collapsible>, 'asChild'>) {
  return <Collapsible data-slot="trace-collapsible" className={cn('flex w-full min-w-0 flex-col', className)} {...props} />;
}

function TraceCollapsibleTrigger({ className, children, ...props }: Omit<React.ComponentProps<typeof CollapsibleTrigger>, 'asChild'>) {
  return (
    <CollapsibleTrigger
      data-slot="trace-collapsible-trigger"
      className={cn('group/trace-collapsible-trigger flex w-fit cursor-pointer items-center gap-inline-gap text-muted-foreground transition-feedback hover:text-foreground has-[[data-status=error]]:text-destructive disabled:cursor-not-allowed disabled:opacity-disabled', control, className)}
      {...props}
    >
      {children}
      <TraceIcon className="transition-feedback group-aria-expanded/trace-collapsible-trigger:rotate-90">
        <ChevronRight />
      </TraceIcon>
    </CollapsibleTrigger>
  );
}

function TraceCollapsibleContent({ className, children, ...props }: Omit<React.ComponentProps<typeof CollapsibleContent>, 'asChild'>) {
  return (
    <CollapsibleContent data-slot="trace-collapsible-content" className="min-w-0" {...props}>
      <div
        data-slot="trace-collapsible-content-inner"
        className={cn('mt-(--trace-gap) ml-inline-gap min-w-0 wrap-break-word border-l-(length:--border-width-default) border-border pl-(--trace-indent) type-body-dense text-muted-foreground', className)}
      >
        {children}
      </div>
    </CollapsibleContent>
  );
}

export { Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceDescription, TraceIcon, TraceLine, TraceTitle };
