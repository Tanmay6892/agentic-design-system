export default { title: 'Patterns' };

const button = 'h-control-md px-control-x py-control-y rounded-control type-label inline-flex items-center justify-center transition-feedback';

export const ApprovalGate = () => (
  <>
    <p className="type-caption text-muted-foreground">Token demo, not a published component.</p>
    <section
      aria-labelledby="gate-title"
      className="bg-card text-card-foreground border border-warning shadow-md flex flex-col"
      style={{ maxWidth: 'var(--approval-gate-max-width)', padding: 'var(--approval-gate-padding)', gap: 'var(--approval-gate-gap)', borderRadius: 'var(--approval-gate-radius)' }}
    >
      <p className="type-label text-warning">Needs your review</p>
      <h2 id="gate-title" className="type-surface-title">Delete 12 draft records?</h2>
      <p className="type-body text-destructive">This can't be undone.</p>
      <div className="flex flex-wrap gap-inline-gap">
        <button type="button" className={`${button} bg-secondary text-secondary-foreground hover:bg-secondary-hover`}>Keep drafts</button>
        <button type="button" className={`${button} bg-destructive text-destructive-foreground hover:bg-destructive-hover`}>Delete records</button>
      </div>
    </section>
  </>
);

const statuses = [
  ['Queued', '○', 'bg-muted text-muted-foreground'],
  ['Running', '◆', 'bg-agent-muted text-agent-muted-foreground'],
  ['Waiting on you', '!', 'bg-warning text-warning-foreground'],
  ['Done', '✓', 'bg-success text-success-foreground'],
  ['Failed', '✕', 'bg-destructive text-destructive-foreground'],
  ['Stopped', '■', 'bg-muted text-muted-foreground'],
];

export const RunStatus = () => (
  <>
    <p className="type-caption text-muted-foreground">Token demo, not a published component.</p>
    <ul className="flex flex-wrap gap-stack-gap">
      {statuses.map(([label, icon, tone]) => (
        <li key={label} className={`${tone} type-label inline-flex items-center px-control-x py-control-y`} style={{ gap: 'var(--run-status-gap)', borderRadius: 'var(--run-status-radius)' }}>
          <span aria-hidden="true">{icon}</span>
          {label}
        </li>
      ))}
    </ul>
  </>
);
