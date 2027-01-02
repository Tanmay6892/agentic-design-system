'use client';

// A subset of shadcn/ui Field (MIT): field, label, description and error.
import * as React from 'react';
import { cn } from '../../lib/cn';
import { Label } from './label';

function Field({ className, orientation = 'vertical', ...props }: React.ComponentProps<'div'> & { orientation?: 'vertical' | 'horizontal' }) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(
        'group/field flex w-full gap-inline-gap',
        orientation === 'vertical' ? 'flex-col' : 'flex-row items-center',
        className,
      )}
      {...props}
    />
  );
}

/** `required` only shows the text. Set `required` on the control too. */
function FieldLabel({ className, required, children, ...props }: React.ComponentProps<typeof Label> & { required?: boolean }) {
  return (
    <Label data-slot="field-label" className={cn('w-fit', className)} {...props}>
      {children}
      {required && <span aria-hidden="true" className="text-muted-foreground">(required)</span>}
    </Label>
  );
}

/** Give it an id and point the control's aria-describedby at it. */
function FieldDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p data-slot="field-description" className={cn('type-body-dense text-muted-foreground', className)} {...props} />;
}

/** Announced when it appears. Give it an id and point the control's aria-describedby at it. */
function FieldError({ className, children, ...props }: React.ComponentProps<'div'>) {
  if (!children) return null;
  return (
    <div role="alert" data-slot="field-error" className={cn('type-body-dense text-destructive', className)} {...props}>
      {children}
    </div>
  );
}

export { Field, FieldDescription, FieldError, FieldLabel };
