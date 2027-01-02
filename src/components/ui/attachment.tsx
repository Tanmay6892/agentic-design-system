// Adapted from shadcn/ui Attachment (MIT). A file or image, with its upload state.
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { cn } from '../../lib/cn';
import { Button } from './button';

const attachmentVariants = cva(
  [
    'group/attachment relative flex max-w-full min-w-0 shrink-0 flex-wrap gap-(--attachment-gap) p-(--attachment-padding)',
    'rounded-(--attachment-radius) border-(length:--border-width-default) border-border bg-card text-card-foreground transition-feedback',
    'has-[>[data-slot=attachment-trigger]:hover]:bg-muted data-[state=error]:border-destructive data-[state=idle]:border-dashed',
  ],
  {
    variants: {
      size: { default: 'type-body-dense', sm: 'type-caption', xs: 'type-caption' },
      orientation: {
        horizontal: 'min-w-[min(100%,var(--attachment-min-width))] items-center',
        vertical: 'w-(--attachment-tile-width) flex-col',
      },
    },
    defaultVariants: { size: 'default', orientation: 'horizontal' },
  },
);

function Attachment({
  className,
  state = 'done',
  size = 'default',
  orientation = 'horizontal',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof attachmentVariants> & { state?: 'idle' | 'uploading' | 'processing' | 'error' | 'done' }) {
  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      aria-busy={state === 'uploading' || state === 'processing' || undefined}
      className={cn(attachmentVariants({ size, orientation }), className)}
      {...props}
    />
  );
}

const attachmentMediaVariants = cva(
  [
    'relative flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-(--radius-control) bg-muted text-foreground [&_svg]:pointer-events-none [&_svg]:size-(--size-icon)',
    'w-(--attachment-media-size) group-data-[size=sm]/attachment:w-(--attachment-media-size-sm) group-data-[size=xs]/attachment:w-(--attachment-media-size-xs) group-data-[orientation=vertical]/attachment:w-full',
    'group-data-[state=error]/attachment:text-destructive group-data-[state=processing]/attachment:text-agent',
    // in progress: the title or description must also say so
    'group-data-[state=processing]/attachment:animate-pulse group-data-[state=uploading]/attachment:animate-pulse motion-reduce:animate-none!',
  ],
  {
    variants: { variant: { icon: '', image: '*:[img]:size-full *:[img]:object-cover' } },
    defaultVariants: { variant: 'icon' },
  },
);

function AttachmentMedia({ className, variant = 'icon', ...props }: React.ComponentProps<'div'> & VariantProps<typeof attachmentMediaVariants>) {
  return <div data-slot="attachment-media" data-variant={variant} className={cn(attachmentMediaVariants({ variant }), className)} {...props} />;
}

function AttachmentContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="attachment-content" className={cn('max-w-full min-w-0 flex-1', className)} {...props} />;
}

// Names wrap rather than truncate, so nothing is cut off.
function AttachmentTitle({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="attachment-title" className={cn('block max-w-full min-w-0 font-medium wrap-anywhere', className)} {...props} />;
}

function AttachmentDescription({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="attachment-description" className={cn('block max-w-full min-w-0 type-caption text-muted-foreground wrap-break-word group-data-[state=error]/attachment:text-destructive', className)} {...props} />;
}

function AttachmentActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn('relative z-sticky flex shrink-0 items-center gap-inline-gap group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-(--attachment-padding) group-data-[orientation=vertical]/attachment:right-(--attachment-padding) group-data-[orientation=vertical]/attachment:rounded-(--radius-control) group-data-[orientation=vertical]/attachment:bg-card', className)}
      {...props}
    />
  );
}

function AttachmentAction({ className, variant, size = 'icon-xs', ...props }: React.ComponentProps<typeof Button>) {
  return <Button data-slot="attachment-action" variant={variant ?? 'ghost'} size={size} className={className} {...props} />;
}

/** Makes the whole chip one control. Give it an aria-label, such as "Open March.xlsx". */
function AttachmentTrigger({ className, asChild = false, type, ...props }: React.ComponentProps<'button'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button';
  return <Comp data-slot="attachment-trigger" type={asChild ? undefined : (type ?? 'button')} className={cn('absolute inset-0 cursor-pointer rounded-(--attachment-radius)', className)} {...props} />;
}

function AttachmentGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="attachment-group" className={cn('flex min-w-0 flex-wrap items-start gap-(--attachment-gap)', className)} {...props} />;
}

export { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle, AttachmentTrigger };
