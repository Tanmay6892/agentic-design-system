'use client';

// Adapted from shadcn/ui Avatar (MIT). Who or what is acting. Pair with a name wherever identity matters.
import * as React from 'react';
import { Avatar as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

function Avatar({ className, size = 'default', ...props }: React.ComponentProps<typeof Primitive.Root> & { size?: 'default' | 'sm' | 'lg' }) {
  return (
    <Primitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        'group/avatar relative inline-flex size-(--avatar-size) shrink-0 rounded-full select-none data-[size=lg]:size-(--avatar-size-lg) data-[size=sm]:size-(--avatar-size-sm)',
        'after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border-(length:--border-width-default) after:border-border',
        className,
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: React.ComponentProps<typeof Primitive.Image>) {
  return <Primitive.Image data-slot="avatar-image" className={cn('aspect-square size-full rounded-full object-cover', className)} {...props} />;
}

function AvatarFallback({ className, ...props }: React.ComponentProps<typeof Primitive.Fallback>) {
  return (
    <Primitive.Fallback
      data-slot="avatar-fallback"
      className={cn('flex size-full items-center justify-center overflow-hidden rounded-full bg-muted type-caption text-muted-foreground [&_svg]:size-(--size-icon)', className)}
      {...props}
    />
  );
}

// A status dot. Give it text for assistive tech, or an icon: colour alone says nothing.
function AvatarBadge({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn('absolute right-0 bottom-0 z-sticky inline-flex size-(--avatar-badge-size) items-center justify-center rounded-full border-(length:--border-width-default) border-background bg-primary text-primary-foreground forced-colors:bg-[CanvasText] [&>svg]:size-full', className)}
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="avatar-group" className={cn('flex -space-x-2 *:data-[slot=avatar]:bg-background', className)} {...props} />;
}

function AvatarGroupCount({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="avatar-group-count" className={cn('relative flex size-(--avatar-size) shrink-0 items-center justify-center rounded-full border-(length:--border-width-default) border-border bg-muted type-caption text-muted-foreground', className)} {...props} />;
}

export { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage };
