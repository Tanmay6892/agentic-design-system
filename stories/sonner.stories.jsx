import { Button } from '../src/components/ui/button';
import { Toaster, toast } from '../src/components/ui/sonner';

export default { title: 'Components/Sonner', component: Toaster };

const Demo = ({ label, run }) => (
  <div style={{ minHeight: 200 }}>
    <Button variant="outline" onClick={run}>{label}</Button>
    <Toaster />
  </div>
);

export const Success = () => <Demo label="Finish a run" run={() => toast.success('238 invoices matched', { description: '2 need your decision.' })} />;
export const ErrorWithRetry = () => <Demo label="Fail an upload" run={() => toast.error('April.xlsx did not upload', { description: 'The connection dropped.', duration: Infinity, action: { label: 'Try again', onClick: () => {} } })} />;
export const WithUndo = () => <Demo label="Archive a record" run={() => toast('Record archived', { duration: Infinity, action: { label: 'Undo', onClick: () => {} } })} />;
