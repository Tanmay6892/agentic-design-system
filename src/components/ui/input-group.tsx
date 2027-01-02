'use client';

// Adapted from shadcn/ui InputGroup (MIT). A field with an icon, unit or button inside its border.
import * as React from 'react';
import { cn } from '../../lib/cn';
import { Button } from './button';

function InputGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        'flex min-h-(--input-group-height) w-full min-w-0 flex-wrap items-center rounded-(--input-group-radius) border-(length:--border-width-default) border-input bg-background text-foreground transition-feedback',
        // the whole group shows the focus ring for its field
        'has-[[data-slot=input-group-control]:focus-visible]:outline-(length:--border-width-focus) has-[[data-slot=input-group-control]:focus-visible]:outline-offset-(--border-width-focus-offset) has-[[data-slot=input-group-control]:focus-visible]:outline-ring has-[[data-slot=input-group-control]:focus-visible]:outline-solid',
        'has-[[aria-invalid=true]]:border-destructive has-[[data-slot=input-group-control]:disabled]:opacity-disabled has-[[data-slot=input-group-control]:read-only]:bg-muted',
        className,
      )}
      {...props}
    />
  );
}

const aligns = {
  'inline-start': 'order-first pl-(--input-group-padding-x)',
  'inline-end': 'order-last pr-(--input-group-padding-x)',
  'block-start': 'order-first basis-full px-(--input-group-padding-x) pt-inline-gap',
  'block-end': 'order-last basis-full px-(--input-group-padding-x) pb-inline-gap',
};

function InputGroupAddon({ className, align = 'inline-start', onClick, ...props }: React.ComponentProps<'div'> & { align?: keyof typeof aligns }) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn('flex cursor-text flex-wrap items-center gap-inline-gap type-body-dense text-muted-foreground [&_svg]:size-(--size-icon) [&_svg]:shrink-0', aligns[align], className)}
      // a click on the decoration lands in the field
      onClick={(event) => {
        onClick?.(event);
        if (!(event.target as HTMLElement).closest('button, a')) event.currentTarget.parentElement?.querySelector<HTMLElement>('[data-slot=input-group-control]')?.focus();
      }}
      {...props}
    />
  );
}

function InputGroupButton({ className, type = 'button', variant = 'ghost', size = 'sm', ...props }: React.ComponentProps<typeof Button>) {
  return <Button type={type} variant={variant} size={size} className={cn(className)} {...props} />;
}

function InputGroupText({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="input-group-text" className={cn('flex items-center gap-inline-gap', className)} {...props} />;
}

const field = 'min-w-0 flex-1 basis-0 border-0 bg-transparent px-(--input-group-padding-x) type-body md:type-body-dense placeholder:text-muted-foreground focus-visible:outline-hidden! disabled:cursor-not-allowed';

function InputGroupInput({ className, ...props }: React.ComponentProps<'input'>) {
  return <input data-slot="input-group-control" className={cn(field, 'self-stretch', className)} {...props} />;
}

function InputGroupTextarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return <textarea data-slot="input-group-control" className={cn(field, 'basis-full field-sizing-content min-h-(--textarea-min-height) resize-none py-inline-gap', className)} {...props} />;
}

export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea };
