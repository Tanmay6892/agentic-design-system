import { useState } from 'react';
import { ApprovalGate } from '../src/components/ui/approval-gate';

export default { title: 'Components/ApprovalGate', component: ApprovalGate };

const noop = () => {};
const remove = { irreversible: true, title: 'Delete 12 draft records?', affects: 'Drafts older than 90 days in Finance.', reversibility: "This can't be undone.", confirmLabel: 'Delete 12 records', onApprove: noop, onReject: noop };
const update = { title: 'Update 12 draft records?', affects: 'Payment status on invoices from last week.', reversibility: 'You can undo this for 24 hours.', confirmLabel: 'Update 12 records', onApprove: noop, onReject: noop };

const Live = (props) => {
  const [status, setStatus] = useState('pending');
  return <ApprovalGate {...props} status={status} onApprove={() => setStatus('approved')} onReject={() => setStatus('rejected')} />;
};

export const Reversible = () => <Live {...update} />;
export const Irreversible = () => <Live {...remove} />;
export const SubmittingAndFailed = () => (
  <div className="flex flex-col gap-section-gap">
    <ApprovalGate {...update} status="submitting" />
    <ApprovalGate {...remove} error="Nothing was deleted. The connection timed out." />
  </div>
);
export const Decided = () => (
  <div className="flex flex-col gap-section-gap">
    <ApprovalGate {...update} status="approved" />
    <ApprovalGate {...remove} status="rejected" />
  </div>
);
