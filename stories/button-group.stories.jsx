import { ChevronDown } from 'lucide-react';
import { Button } from '../src/components/ui/button';
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '../src/components/ui/button-group';

export default { title: 'Components/ButtonGroup', component: ButtonGroup };

export const Outline = () => (
  <ButtonGroup aria-label="Export"><Button variant="outline">CSV</Button><Button variant="outline">Excel</Button><Button variant="outline">PDF</Button></ButtonGroup>
);
export const Split = () => (
  <ButtonGroup aria-label="Run"><Button>Start run</Button><ButtonGroupSeparator /><Button size="icon" aria-label="Run options"><ChevronDown /></Button></ButtonGroup>
);
export const WithText = () => (
  <ButtonGroup aria-label="Page size"><ButtonGroupText>Rows</ButtonGroupText><Button variant="outline">25</Button><Button variant="outline">50</Button></ButtonGroup>
);
export const Vertical = () => (
  <ButtonGroup orientation="vertical" aria-label="Zoom"><Button variant="outline">Zoom in</Button><Button variant="outline">Zoom out</Button></ButtonGroup>
);
