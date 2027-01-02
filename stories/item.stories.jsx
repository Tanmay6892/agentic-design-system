import { Bot, ChevronRight, FileText } from 'lucide-react';
import { Button } from '../src/components/ui/button';
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle } from '../src/components/ui/item';

export default { title: 'Components/Item', component: Item };

export const Single = () => (
  <div className="max-w-(--size-measure)">
    <Item variant="outline">
      <ItemMedia variant="icon"><FileText aria-hidden="true" /></ItemMedia>
      <ItemContent><ItemTitle>April.xlsx</ItemTitle><ItemDescription>240 rows, added today</ItemDescription></ItemContent>
      <ItemActions><Button variant="outline" size="sm">Open</Button></ItemActions>
    </Item>
  </div>
);
export const List = () => (
  <ItemGroup className="max-w-(--size-measure)">
    {['Match March invoices', 'Chase late payments'].map((name) => (
      <Item key={name} asChild variant="muted">
        <a href="#run"><ItemMedia variant="icon"><Bot aria-hidden="true" /></ItemMedia><ItemContent><ItemTitle>{name}</ItemTitle><ItemDescription>Finance agent</ItemDescription></ItemContent><ChevronRight aria-hidden="true" className="size-(--size-icon)" /></a>
      </Item>
    ))}
    <ItemSeparator />
    <Item size="xs"><ItemContent><ItemTitle>Older runs are archived after 90 days</ItemTitle></ItemContent></Item>
  </ItemGroup>
);
