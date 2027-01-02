import { Button } from '../src/components/ui/button';
import { Spinner } from '../src/components/ui/spinner';

export default { title: 'Components/Spinner', component: Spinner };

export const Alone = () => <Spinner aria-label="Loading invoices" />;
export const WithText = () => (
  <p role="status" className="flex items-center gap-inline-gap type-body-dense"><Spinner role={undefined} aria-label={undefined} aria-hidden="true" />Reading 3 files</p>
);
export const ButtonLoading = () => <div><Button loading>Matching</Button></div>;
