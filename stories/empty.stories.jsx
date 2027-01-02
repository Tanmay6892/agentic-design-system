import { Inbox } from 'lucide-react';
import { Button } from '../src/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '../src/components/ui/empty';

export default { title: 'Components/Empty', component: Empty };

export const NoRuns = () => (
  <Empty className="border">
    <EmptyHeader>
      <EmptyMedia variant="icon"><Inbox aria-hidden="true" /></EmptyMedia>
      <EmptyTitle>No agent runs yet</EmptyTitle>
      <EmptyDescription>Runs appear here with their steps and results.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent><Button>Start a run</Button></EmptyContent>
  </Empty>
);
