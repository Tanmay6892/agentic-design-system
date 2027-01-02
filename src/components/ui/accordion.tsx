'use client';

// Adapted from shadcn/ui Accordion (MIT). Sections that open in place.
import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { Accordion as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function Accordion({ className, ...props }: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="accordion" className={cn('flex w-full flex-col', className)} {...props} />;
}

function AccordionItem({ className, ...props }: React.ComponentProps<typeof Primitive.Item>) {
  return <Primitive.Item data-slot="accordion-item" className={cn('border-border not-last:border-b-(length:--border-width-default)', className)} {...props} />;
}

// `level` sets the heading level so the page outline stays correct.
function AccordionTrigger({ className, children, level = 3, ...props }: React.ComponentProps<typeof Primitive.Trigger> & { level?: 2 | 3 | 4 | 5 | 6 }) {
  const Heading = `h${level}` as 'h3';
  return (
    <Primitive.Header asChild>
      <Heading className="flex">
        <Primitive.Trigger
          data-slot="accordion-trigger"
          className={cn(
            'group/accordion-trigger flex min-h-(--size-control-md) flex-1 items-center justify-between gap-(--accordion-gap) rounded-(--accordion-radius) py-(--accordion-padding-y) text-left type-label wrap-anywhere',
            'hover:underline disabled:pointer-events-none disabled:opacity-disabled',
            className,
          )}
          {...props}
        >
          {children}
          <ChevronDown aria-hidden="true" className="size-(--size-icon) shrink-0 text-muted-foreground transition-feedback group-data-[state=open]/accordion-trigger:rotate-180" />
        </Primitive.Trigger>
      </Heading>
    </Primitive.Header>
  );
}

function AccordionContent({ className, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return <Primitive.Content data-slot="accordion-content" className={cn('overflow-hidden pb-(--accordion-padding-y) type-body-dense wrap-break-word transition-enter starting:opacity-0', className)} {...props} />;
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
