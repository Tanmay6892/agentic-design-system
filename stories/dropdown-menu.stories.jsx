import { useState } from 'react';
import { Copy, Ellipsis, Trash2 } from 'lucide-react';
import { Button } from '../src/components/ui/button';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from '../src/components/ui/dropdown-menu';

export default { title: 'Components/DropdownMenu', component: DropdownMenu };

const Trigger = () => (
  <DropdownMenuTrigger asChild><Button variant="outline" size="icon" aria-label="Run actions"><Ellipsis /></Button></DropdownMenuTrigger>
);

const Actions = ({ open }) => (
  <DropdownMenu defaultOpen={open} modal={!open}>
    <Trigger />
    <DropdownMenuContent>
      <DropdownMenuLabel>This run</DropdownMenuLabel>
      <DropdownMenuItem><Copy />Duplicate<DropdownMenuShortcut>Ctrl D</DropdownMenuShortcut></DropdownMenuItem>
      <DropdownMenuItem disabled>Export results</DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Share with</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem>Finance team</DropdownMenuItem>
          <DropdownMenuItem>Auditors</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive"><Trash2 />Delete run</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

const Options = () => {
  const [notify, setNotify] = useState(true);
  const [detail, setDetail] = useState('summary');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline">View options</Button></DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem checked={notify} onCheckedChange={setNotify}>Notify when done</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel inset>Detail</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={detail} onValueChange={setDetail}>
          <DropdownMenuRadioItem value="summary">Summary</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="steps">Every step</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const Closed = () => <div><Actions /></div>;
export const Open = () => <div style={{ minHeight: 280 }}><Actions open /></div>;
export const CheckboxAndRadio = () => <div><Options /></div>;
