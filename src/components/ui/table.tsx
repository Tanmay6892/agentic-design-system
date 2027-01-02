// Adapted from shadcn/ui Table (MIT). For comparing records across columns.
import * as React from 'react';
import { cn } from '../../lib/cn';

// The wrapper scrolls sideways, so it takes focus and needs a name.
function Table({ className, label = 'Table', ...props }: React.ComponentProps<'table'> & { label?: string }) {
  return (
    <div data-slot="table-container" role="region" aria-label={label} tabIndex={0} className="relative w-full overflow-x-auto rounded-(--table-radius)">
      <table data-slot="table" className={cn('w-full caption-bottom border-collapse type-body-dense', className)} {...props} />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return <thead data-slot="table-header" className={cn(className)} {...props} />;
}

function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return <tbody data-slot="table-body" className={cn('[&_tr:last-child]:border-0', className)} {...props} />;
}

function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return <tfoot data-slot="table-footer" className={cn('border-t-(length:--border-width-default) border-border bg-muted type-label', className)} {...props} />;
}

function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return (
    <tr
      data-slot="table-row"
      className={cn('border-b-(length:--border-width-default) border-border transition-feedback hover:bg-accent data-[state=selected]:bg-muted has-aria-expanded:bg-muted', className)}
      {...props}
    />
  );
}

function TableHead({ className, scope = 'col', ...props }: React.ComponentProps<'th'>) {
  return <th data-slot="table-head" scope={scope} className={cn('h-(--table-head-height) px-(--table-cell-padding-x) text-left align-middle type-label', className)} {...props} />;
}

function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return <td data-slot="table-cell" className={cn('px-(--table-cell-padding-x) py-(--table-cell-padding-y) align-middle', className)} {...props} />;
}

function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
  return <caption data-slot="table-caption" className={cn('mt-stack-gap text-left type-caption text-muted-foreground', className)} {...props} />;
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow };
