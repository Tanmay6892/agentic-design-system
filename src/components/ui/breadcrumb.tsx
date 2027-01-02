// Adapted from shadcn/ui Breadcrumb (MIT). Where this page sits.
import * as React from 'react';
import { ChevronRight, Ellipsis } from 'lucide-react';
import { Slot } from 'radix-ui';
import { cn } from '../../lib/cn';

function Breadcrumb(props: React.ComponentProps<'nav'>) {
  return <nav aria-label="Breadcrumb" data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
  return <ol data-slot="breadcrumb-list" className={cn('flex flex-wrap items-center gap-(--breadcrumb-gap) type-body-dense wrap-break-word text-muted-foreground', className)} {...props} />;
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
  return <li data-slot="breadcrumb-item" className={cn('inline-flex min-w-0 items-center gap-(--breadcrumb-gap)', className)} {...props} />;
}

function BreadcrumbLink({ className, asChild = false, ...props }: React.ComponentProps<'a'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'a';
  return <Comp data-slot="breadcrumb-link" className={cn('inline-flex min-h-(--size-target-min) items-center transition-feedback hover:text-foreground hover:underline', className)} {...props} />;
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="breadcrumb-page" aria-current="page" className={cn('type-label text-foreground', className)} {...props} />;
}

function BreadcrumbSeparator({ className, children, ...props }: React.ComponentProps<'li'>) {
  return (
    <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" className={cn('[&>svg]:size-(--size-icon)', className)} {...props}>
      {children ?? <ChevronRight />}
    </li>
  );
}

// Stands for hidden levels. To make them reachable, put it inside a DropdownMenu trigger with its own label.
function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span data-slot="breadcrumb-ellipsis" className={cn('flex size-(--size-target-min) items-center justify-center [&>svg]:size-(--size-icon)', className)} {...props}>
      <Ellipsis aria-hidden="true" />
      <span className="sr-only">More levels</span>
    </span>
  );
}

export { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator };
