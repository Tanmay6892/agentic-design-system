'use client';

// Adapted from shadcn/ui Pagination (MIT). Moving through pages of records, as links.
import * as React from 'react';
import { ChevronLeft, ChevronRight, Ellipsis } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Button } from './button';

function Pagination({ className, ...props }: React.ComponentProps<'nav'>) {
  return <nav aria-label="Pagination" data-slot="pagination" className={cn('flex w-full justify-center', className)} {...props} />;
}

function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
  return <ul data-slot="pagination-content" className={cn('flex flex-wrap items-center justify-center gap-(--pagination-gap)', className)} {...props} />;
}

function PaginationItem(props: React.ComponentProps<'li'>) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = React.ComponentProps<'a'> & {
  isActive?: boolean;
  /** There is no page in this direction. */
  disabled?: boolean;
  size?: React.ComponentProps<typeof Button>['size'];
};

function PaginationLink({ className, isActive, disabled, href, size = 'icon', ...props }: PaginationLinkProps) {
  return (
    <Button asChild variant={isActive ? 'outline' : 'ghost'} size={size} disabled={disabled} className={cn(isActive && 'bg-muted forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none', 'tabular-nums', className)}>
      <a data-slot="pagination-link" aria-current={isActive ? 'page' : undefined} aria-disabled={disabled || undefined} role={disabled ? 'link' : undefined} href={disabled ? undefined : href} {...props} />
    </Button>
  );
}

function PaginationPrevious({ text = 'Previous', ...props }: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink aria-label={`${text} page`} size="default" {...props}>
      <ChevronLeft aria-hidden="true" />
      <span className="sr-only sm:not-sr-only">{text}</span>
    </PaginationLink>
  );
}

function PaginationNext({ text = 'Next', ...props }: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink aria-label={`${text} page`} size="default" {...props}>
      <span className="sr-only sm:not-sr-only">{text}</span>
      <ChevronRight aria-hidden="true" />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span data-slot="pagination-ellipsis" className={cn('flex size-(--size-control-sm) items-center justify-center [&>svg]:size-(--size-icon)', className)} {...props}>
      <Ellipsis aria-hidden="true" />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious };
