'use client';

// Adapted from shadcn/ui CodeBlock (MIT). Code, commands and diffs an agent produced or will run.
import * as React from 'react';
import { Check, Copy, TriangleAlert } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';
import { Button } from './button';

const codeBlockVariants = cva(
  'group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-(--code-block-radius) border-(length:--border-width-default) bg-card type-body-dense',
  {
    variants: { variant: { default: 'border-border text-card-foreground', destructive: 'border-destructive text-destructive' } },
    defaultVariants: { variant: 'default' },
  },
);

function CodeBlock({ className, variant = 'default', size = 'default', ...props }: React.ComponentProps<'div'> & VariantProps<typeof codeBlockVariants> & { size?: 'default' | 'sm' }) {
  return <div data-slot="code-block" data-variant={variant} data-size={size} className={cn(codeBlockVariants({ variant }), className)} {...props} />;
}

function CodeBlockHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="code-block-header" className={cn('flex min-w-0 shrink-0 flex-wrap items-center gap-inline-gap px-(--code-block-padding-x) pt-(--code-block-padding-y) text-muted-foreground', className)} {...props} />;
}

function CodeBlockTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="code-block-title" className={cn('min-w-0 type-label text-foreground wrap-anywhere [&_svg]:mr-inline-gap [&_svg]:inline-block [&_svg]:size-(--size-icon) [&_svg]:align-middle', className)} {...props} />;
}

// Placed straight inside CodeBlock, the actions sit in the top corner. They stay visible, so they can be found.
function CodeBlockActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn('ml-auto flex shrink-0 items-center gap-inline-gap [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:top-inline-gap [[data-slot=code-block]>&]:right-inline-gap [[data-slot=code-block]>&]:rounded-(--radius-control) [[data-slot=code-block]>&]:bg-card', className)}
      {...props}
    />
  );
}

function CodeBlockCopyButton({ value, variant = 'ghost', size = 'icon-xs', onClick, ...props }: React.ComponentProps<typeof Button> & { value: string }) {
  const [state, setState] = React.useState<'idle' | 'copied' | 'failed'>('idle');
  React.useEffect(() => {
    if (state === 'idle') return;
    const timeout = setTimeout(() => setState('idle'), 2000);
    return () => clearTimeout(timeout);
  }, [state]);
  const label = state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy';
  return (
    <>
      <Button
        data-slot="code-block-copy-button"
        data-state={state}
        variant={variant}
        size={size}
        aria-label={label}
        onClick={(event) => {
          onClick?.(event);
          // the clipboard is missing on insecure pages and can be refused
          Promise.resolve()
            .then(() => navigator.clipboard.writeText(value))
            .then(() => setState('copied'), () => setState('failed'));
        }}
        {...props}
      >
        {state === 'copied' ? <Check aria-hidden="true" /> : state === 'failed' ? <TriangleAlert aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </Button>
      <span aria-live="polite" className="sr-only">{state === 'idle' ? '' : label}</span>
    </>
  );
}

function CodeBlockContent({
  className,
  children,
  style,
  wrap = false,
  lineNumbers = false,
  startLine = 1,
  ...props
}: React.ComponentProps<'pre'> & { wrap?: boolean; lineNumbers?: boolean; startLine?: number }) {
  return (
    <pre
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      data-numbered={lineNumbers || undefined}
      dir="ltr"
      // focusable so it can be scrolled with the keyboard
      tabIndex={0}
      role="region"
      aria-label="Code"
      style={{ counterReset: `line ${startLine - 1}`, ...style }}
      className={cn(
        'm-0 min-h-0 min-w-0 overflow-auto px-(--code-block-padding-x) py-(--code-block-padding-y) text-left type-code focus-visible:-outline-offset-(--border-width-focus)',
        'group-has-[>[data-slot=code-block-actions]]/code-block:pr-(--size-control-lg)',
        'data-wrap:whitespace-pre-wrap data-wrap:wrap-anywhere',
        className,
      )}
      {...props}
    >
      <code data-slot="code-block-code" className="grid min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0">
        {lineNumbers && typeof children === 'string'
          ? children.replace(/\n$/, '').split('\n').map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)
          : children}
      </code>
    </pre>
  );
}

const codeBlockLineVariants = cva(
  [
    'relative -mx-(--code-block-padding-x) block min-h-lh px-(--code-block-padding-x) after:absolute after:top-0 after:left-(--border-width-default) after:select-none',
    'in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-inline-gap in-data-numbered:[counter-increment:line]',
    'in-data-numbered:before:min-w-(--code-block-gutter) in-data-numbered:before:text-right in-data-numbered:before:text-muted-foreground in-data-numbered:before:select-none in-data-numbered:before:content-[counter(line)]',
  ],
  {
    // added and removed carry a sign as well as a fill
    variants: { variant: { default: '', highlighted: 'bg-muted', added: "bg-muted after:content-['+']", removed: "bg-muted text-destructive after:content-['−']" } },
    defaultVariants: { variant: 'default' },
  },
);

function CodeBlockLine({ className, variant = 'default', children, ...props }: React.ComponentProps<'span'> & VariantProps<typeof codeBlockLineVariants>) {
  // An empty line holds a newline so copying a selection keeps blank lines.
  const empty = children === undefined || children === null || children === '';
  return (
    <span data-slot="code-block-line" data-variant={variant} className={cn(codeBlockLineVariants({ variant }), className)} {...props}>
      <span data-slot="code-block-line-content" className="min-w-0">{empty ? '\n' : children}</span>
    </span>
  );
}

function CodeBlockFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="code-block-footer" className={cn('flex min-w-0 shrink-0 flex-wrap items-center gap-inline-gap px-(--code-block-padding-x) pb-(--code-block-padding-y) type-caption text-muted-foreground', className)} {...props} />;
}

export { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockFooter, CodeBlockHeader, CodeBlockLine, CodeBlockTitle };
