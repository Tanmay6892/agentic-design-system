'use client';

// The state of one agent run. Colour is never the only signal: icon and label are always there.
import * as React from 'react';
import { Check, Clock, LoaderCircle, Square, TriangleAlert, X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Badge } from './badge';
import { Button } from './button';

const states = {
  queued: { label: 'Queued', Icon: Clock, variant: 'outline', stoppable: true, tone: 'text-muted-foreground' },
  running: { label: 'Running', Icon: LoaderCircle, variant: 'agent', stoppable: true, tone: '' },
  waiting: { label: 'Waiting on you', Icon: TriangleAlert, variant: 'warning', stoppable: true, tone: '' },
  done: { label: 'Done', Icon: Check, variant: 'success', stoppable: false, tone: '' },
  failed: { label: 'Failed', Icon: X, variant: 'destructive', stoppable: false, tone: '' },
  stopped: { label: 'Stopped', Icon: Square, variant: 'outline', stoppable: false, tone: '' },
} as const;

type RunState = keyof typeof states;

type RunStatusProps = React.ComponentProps<'div'> & {
  status: RunState;
  /** Replaces the default wording. */
  label?: string;
  /** What the run is doing or why it ended. */
  detail?: React.ReactNode;
  /** Shows Stop while queued, running or waiting. */
  onStop?: () => void;
};

function RunStatus({ className, status, label, detail, onStop, ...props }: RunStatusProps) {
  const { label: fallback, Icon, variant, stoppable, tone } = states[status];
  const region = React.useRef<HTMLDivElement>(null);
  return (
    <div data-slot="run-status" data-status={status} className={cn('flex flex-wrap items-center gap-stack-gap', className)} {...props}>
      <div ref={region} role="status" tabIndex={-1} className="flex min-w-0 flex-wrap items-center gap-(--run-status-gap)">
        <Badge variant={variant} className={cn('gap-(--run-status-gap) rounded-(--run-status-radius) [&>svg]:size-(--run-status-icon-size)', tone)}>
          <Icon aria-hidden="true" className={status === 'running' ? 'animate-spin motion-reduce:animate-none' : undefined} />
          {label ?? fallback}
        </Badge>
        {detail && <span className="type-body-dense text-muted-foreground wrap-break-word">{detail}</span>}
      </div>
      {onStop && stoppable && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            // Stop disappears once the run ends, so move focus to the status first.
            region.current?.focus();
            onStop();
          }}
        >
          Stop
        </Button>
      )}
    </div>
  );
}

export { RunStatus };
export type { RunState };
