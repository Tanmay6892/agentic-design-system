import { LoaderCircle } from 'lucide-react';
import { Badge } from '../src/components/ui/badge';
import { Button } from '../src/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../src/components/ui/card';

const box = { maxWidth: 'var(--size-measure)' };

export default { title: 'Components/Card', component: Card };

export const Sizes = () => (
  <div className="flex flex-col gap-section-gap" style={box}>
    {['default', 'sm'].map((size) => (
      <Card key={size} size={size}>
        <CardHeader>
          <CardTitle><h2>Nightly reconciliation</h2></CardTitle>
          <CardDescription>Matches 240 invoices against payments.</CardDescription>
          <CardAction><Badge variant="warning">Waiting</Badge></CardAction>
        </CardHeader>
        <CardContent>The agent will update 12 draft records. You can undo this for 24 hours.</CardContent>
        <CardFooter>
          <Button>Approve run</Button>
          <Button variant="outline">Reject</Button>
        </CardFooter>
      </Card>
    ))}
  </div>
);

const states = { display: 'grid', gap: 'var(--spacing-stack-gap)', maxWidth: 'var(--size-measure)' };
const head = (title, text) => (
  <CardHeader><CardTitle>{title}</CardTitle><CardDescription>{text}</CardDescription></CardHeader>
);

export const InteractiveAndSelected = () => (
  <div style={states}>
    <Card interactive asChild size="sm"><a href="#run">{head('Nightly reconciliation', 'Opens the run.')}</a></Card>
    <Card interactive selected asChild size="sm"><button type="button" aria-pressed="true">{head('Vendor sync', 'Selected.')}</button></Card>
  </div>
);

export const LoadingEmptyError = () => (
  <div style={states}>
    <Card aria-busy="true">
      <CardContent role="status" className="flex items-center gap-inline-gap">
        <LoaderCircle aria-hidden="true" className="size-icon animate-spin motion-reduce:animate-none" /> Loading runs…
      </CardContent>
    </Card>
    <Card>
      {head('No runs yet', 'Runs appear here after the agent starts.')}
      <CardContent><Button>Start a run</Button></CardContent>
    </Card>
    <Card>
      <CardHeader><CardTitle className="text-destructive">Couldn't load runs</CardTitle><CardDescription>The connection timed out.</CardDescription></CardHeader>
      <CardContent><Button variant="outline">Try again</Button></CardContent>
    </Card>
  </div>
);
