import { useState } from 'react';
import { FileText, Play, Search } from 'lucide-react';
import { Button } from '../src/components/ui/button';
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from '../src/components/ui/command';

export default { title: 'Components/Command', component: Command };

const Items = () => (
  <>
    <CommandInput placeholder="Search commands" />
    <CommandList>
      <CommandEmpty>No command matches. Try "run" or "file".</CommandEmpty>
      <CommandGroup heading="Runs">
        <CommandItem><Play />Start a run<CommandShortcut>Ctrl R</CommandShortcut></CommandItem>
        <CommandItem><Search />Find a past run</CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Files">
        <CommandItem><FileText />Open bank export</CommandItem>
        <CommandItem disabled><FileText />Open audit log</CommandItem>
      </CommandGroup>
    </CommandList>
  </>
);

export const Inline = () => <div className="max-w-(--size-measure)"><Command label="Commands"><Items /></Command></div>;

const InDialog = () => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button variant="outline" onClick={() => setOpen(true)}>Open command menu</Button>
      <CommandDialog open={open} onOpenChange={setOpen}><Items /></CommandDialog>
    </div>
  );
};

export const Dialog = () => <InDialog />;
