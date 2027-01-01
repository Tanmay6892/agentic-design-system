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
          <Button variant="secondary">Reject</Button>
        </CardFooter>
      </Card>
    ))}
  </div>
);
