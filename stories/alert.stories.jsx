import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '../src/components/ui/alert';
import { Button } from '../src/components/ui/button';

export default { title: 'Components/Alert', component: Alert };

const rows = [
  ['default', Info, 'Drafts save automatically', 'You can leave this page at any time.'],
  ['info', Info, 'A newer version is available', 'Reload to get the latest plan.'],
  ['success', CircleCheck, '240 invoices matched', 'Nothing needs your review.'],
  ['warning', TriangleAlert, '12 records need review', 'The agent stopped before changing them.'],
  ['destructive', CircleX, "The run didn't finish", 'Nothing was deleted. The connection timed out.'],
];

export const Variants = () => (
  <div className="flex flex-col gap-stack-gap">
    {rows.map(([variant, Icon, title, text]) => (
      <Alert key={variant} variant={variant}>
        <Icon aria-hidden="true" />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{text}</AlertDescription>
      </Alert>
    ))}
  </div>
);

export const WithAction = () => (
  <Alert variant="destructive">
    <CircleX aria-hidden="true" />
    <AlertTitle>The run didn't finish</AlertTitle>
    <AlertDescription>Nothing was deleted. The connection timed out.</AlertDescription>
    <AlertAction><Button variant="outline" size="sm">Try again</Button></AlertAction>
  </Alert>
);

export const WithoutIcon = () => (
  <Alert>
    <AlertTitle>Drafts save automatically</AlertTitle>
    <AlertDescription>Use this only for neutral notes.</AlertDescription>
  </Alert>
);
