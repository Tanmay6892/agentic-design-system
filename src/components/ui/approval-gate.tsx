'use client';

// A human decision before the agent acts. States the action, what it affects and whether it can be undone.
import * as React from 'react';
import { TriangleAlert } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Badge } from './badge';
import { Button } from './button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card';
import { FieldError } from './field';

type ApprovalGateProps = Omit<React.ComponentProps<'div'>, 'title'> & {
  /** The action, as a question or statement. */
  title: string;
  /** What it affects. */
  affects: React.ReactNode;
  /** Whether and how it can be undone. */
  reversibility: React.ReactNode;
  irreversible?: boolean;
  /** Names the action: "Delete 12 records", not "Approve". */
  confirmLabel: string;
  rejectLabel?: string;
  status?: 'pending' | 'submitting' | 'approved' | 'rejected';
  /** Why the last attempt did not go through. */
  error?: string;
  /** Match the page's outline. */
  headingLevel?: 2 | 3 | 4;
  onApprove: () => void;
  onReject: () => void;
};

function ApprovalGate({ className, title, affects, reversibility, irreversible = false, confirmLabel, rejectLabel = 'Reject', status = 'pending', error, headingLevel = 3, onApprove, onReject, children, ...props }: ApprovalGateProps) {
  const titleId = React.useId();
  const outcome = React.useRef<HTMLDivElement>(null);
  const previous = React.useRef(status);
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
  const decided = status === 'approved' || status === 'rejected';
  const busy = status === 'submitting';

  React.useEffect(() => {
    // The buttons are gone after a decision: move focus to the result, but never on first render.
    if (previous.current !== status && (status === 'approved' || status === 'rejected')) outcome.current?.focus();
    previous.current = status;
  }, [status]);

  return (
    <Card
      data-slot="approval-gate"
      data-status={status}
      role="group"
      aria-labelledby={titleId}
      aria-busy={busy || undefined}
      className={cn(
        'w-full max-w-(--approval-gate-max-width) rounded-(--approval-gate-radius) gap-(--approval-gate-gap) [--card-inset:var(--approval-gate-padding)]',
        irreversible && !decided && 'border-warning',
        className,
      )}
      {...props}
    >
      <CardHeader>
        {irreversible && !decided && (
          <Badge variant="warning" className="mb-(--approval-gate-gap)">
            <TriangleAlert aria-hidden="true" /> Review needed
          </Badge>
        )}
        <CardTitle><Heading id={titleId}>{title}</Heading></CardTitle>
        <CardDescription>{affects}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-(--approval-gate-gap)">
        <p className={irreversible ? 'text-destructive' : undefined}>{reversibility}</p>
        {children}
        <FieldError>{decided ? undefined : error}</FieldError>
      </CardContent>
      <CardFooter className="rounded-b-(--approval-gate-radius)">
        {decided ? (
          <div ref={outcome} role="status" tabIndex={-1} className="flex items-center gap-inline-gap">
            <Badge variant={status === 'approved' ? 'success' : 'secondary'}>{status === 'approved' ? 'Approved' : 'Rejected'}</Badge>
          </div>
        ) : (
          <>
            {/* The safe choice comes first. */}
            <Button variant="outline" disabled={busy} onClick={onReject}>{rejectLabel}</Button>
            <Button variant={irreversible ? 'destructive' : 'default'} loading={busy} onClick={onApprove}>{confirmLabel}</Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}

export { ApprovalGate };
