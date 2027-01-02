import { useState } from 'react';
import { RunStatus } from '../src/components/ui/run-status';

export default { title: 'Components/RunStatus', component: RunStatus };

export const States = () => (
  <div className="flex flex-col gap-stack-gap">
    <RunStatus status="queued" onStop={() => {}} />
    <RunStatus status="running" detail="Matching invoice 120 of 240" onStop={() => {}} />
    <RunStatus status="waiting" detail="Approve 12 record updates" onStop={() => {}} />
    <RunStatus status="done" detail="240 invoices matched" />
    <RunStatus status="failed" detail="The connection timed out" />
    <RunStatus status="stopped" detail="Stopped by you" />
  </div>
);

export const Stopping = () => {
  const [status, setStatus] = useState('running');
  return <RunStatus status={status} onStop={() => setStatus('stopped')} />;
};
