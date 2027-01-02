import { Button } from '../src/components/ui/button';
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from '../src/components/ui/popover';

export default { title: 'Components/Popover', component: Popover };

const Example = ({ open }) => (
  <Popover defaultOpen={open}>
    <PopoverTrigger asChild><Button variant="outline">Run details</Button></PopoverTrigger>
    <PopoverContent aria-labelledby="run-title" aria-describedby="run-text">
      <PopoverHeader>
        <PopoverTitle id="run-title">March matching</PopoverTitle>
        <PopoverDescription id="run-text">240 invoices checked against the bank export.</PopoverDescription>
      </PopoverHeader>
    </PopoverContent>
  </Popover>
);

export const Closed = () => <div><Example /></div>;
export const Open = () => <div style={{ minHeight: 240 }}><Example open /></div>;
