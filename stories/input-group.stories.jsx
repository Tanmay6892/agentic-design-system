import { ArrowUp, Search, X } from 'lucide-react';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from '../src/components/ui/input-group';

export default { title: 'Components/InputGroup', component: InputGroup };

export const Fields = () => (
  <div className="flex max-w-(--size-measure) flex-col gap-stack-gap">
    <InputGroup>
      <InputGroupAddon><Search aria-hidden="true" /></InputGroupAddon>
      <InputGroupInput aria-label="Search invoices" placeholder="Search invoices" />
      <InputGroupAddon align="inline-end"><InputGroupButton size="icon-sm" aria-label="Clear search"><X /></InputGroupButton></InputGroupAddon>
    </InputGroup>
    <InputGroup>
      <InputGroupAddon><InputGroupText>INR</InputGroupText></InputGroupAddon>
      <InputGroupInput aria-label="Approval limit in rupees" inputMode="decimal" defaultValue="50000" />
    </InputGroup>
    <InputGroup><InputGroupInput aria-label="Reference" aria-invalid="true" defaultValue="INV-??" /></InputGroup>
    <InputGroup><InputGroupInput aria-label="Locked reference" disabled defaultValue="INV-1041" /></InputGroup>
  </div>
);
export const Prompt = () => (
  <InputGroup className="max-w-(--size-measure)">
    <InputGroupTextarea aria-label="Message the agent" placeholder="Ask the agent to do something" />
    <InputGroupAddon align="block-end" className="justify-between">
      <InputGroupText>0 of 2000</InputGroupText>
      <InputGroupButton variant="default" size="icon-sm" aria-label="Send"><ArrowUp /></InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
);
