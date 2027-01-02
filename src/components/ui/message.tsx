// Adapted from shadcn/ui Message (MIT). Layout for one turn: who spoke, what they said, when.
import * as React from 'react';
import { cn } from '../../lib/cn';

function MessageGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="message-group" className={cn('flex min-w-0 flex-col gap-(--message-gap)', className)} {...props} />;
}

function Message({ className, align = 'start', ...props }: React.ComponentProps<'div'> & { align?: 'start' | 'end' }) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn('group/message relative flex w-full min-w-0 gap-(--message-gap) type-body-dense data-[align=end]:flex-row-reverse', className)}
      {...props}
    />
  );
}

function MessageAvatar({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="message-avatar"
      className={cn('flex size-(--message-avatar-size) shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted type-caption [&_img]:size-full [&_img]:object-cover [&_svg]:size-(--size-icon)', className)}
      {...props}
    />
  );
}

function MessageContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="message-content" className={cn('flex w-full min-w-0 flex-col gap-(--message-gap) wrap-break-word group-data-[align=end]/message:items-end', className)} {...props} />;
}

function MessageHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="message-header" className={cn('flex max-w-full min-w-0 flex-wrap items-center gap-inline-gap type-caption text-muted-foreground', className)} {...props} />;
}

function MessageFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="message-footer" className={cn('flex max-w-full min-w-0 flex-wrap items-center gap-inline-gap type-caption text-muted-foreground group-data-[align=end]/message:justify-end', className)} {...props} />;
}

export { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader };
