import { ToggleGroup, ToggleGroupItem } from '../src/components/ui/toggle-group';

export default { title: 'Components/ToggleGroup', component: ToggleGroup };

export const Single = () => (
  <ToggleGroup type="single" defaultValue="all" variant="outline" joined aria-label="Show invoices">
    <ToggleGroupItem value="all">All</ToggleGroupItem><ToggleGroupItem value="open">Open</ToggleGroupItem><ToggleGroupItem value="paid">Paid</ToggleGroupItem>
  </ToggleGroup>
);
export const Multiple = () => (
  <ToggleGroup type="multiple" defaultValue={['amount']} variant="outline" aria-label="Match on">
    <ToggleGroupItem value="amount">Amount</ToggleGroupItem><ToggleGroupItem value="date">Date</ToggleGroupItem><ToggleGroupItem value="ref">Reference</ToggleGroupItem>
  </ToggleGroup>
);
