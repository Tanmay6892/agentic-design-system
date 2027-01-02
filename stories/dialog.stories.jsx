import { useState } from 'react';
import { Button } from '../src/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../src/components/ui/dialog';
import { Field, FieldError, FieldLabel } from '../src/components/ui/field';
import { Input } from '../src/components/ui/input';

export default { title: 'Components/Dialog', component: Dialog };

export const ConfirmDestructive = () => (
  <div><Dialog>
    <DialogTrigger asChild><Button variant="destructive">Delete records</Button></DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Delete 12 draft records?</DialogTitle>
        <DialogDescription>This can't be undone.</DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose asChild><Button variant="secondary">Keep records</Button></DialogClose>
        <Button variant="destructive">Delete 12 records</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog></div>
);

export const WithForm = () => (
  <div><Dialog>
    <DialogTrigger asChild><Button variant="outline">Rename agent</Button></DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Rename agent</DialogTitle>
        <DialogDescription>The new name shows in run history.</DialogDescription>
      </DialogHeader>
      <Field>
        <FieldLabel htmlFor="rename">Name</FieldLabel>
        <Input id="rename" defaultValue="Invoice reconciler" />
      </Field>
      <DialogFooter>
        <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
        <Button>Save name</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog></div>
);

function Alert({ startBusy = false, startError = false }) {
  const [busy, setBusy] = useState(startBusy);
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">{startError ? 'Failed state' : startBusy ? 'Busy state' : 'Alert'}</Button></DialogTrigger>
      <DialogContent alert busy={busy}>
        <DialogHeader>
          <DialogTitle>Delete 12 draft records?</DialogTitle>
          <DialogDescription>This can't be undone.</DialogDescription>
        </DialogHeader>
        {startError && <FieldError>Nothing was deleted. The connection timed out.</FieldError>}
        <DialogFooter>
          <DialogClose asChild><Button variant="outline" disabled={busy}>Keep records</Button></DialogClose>
          <Button variant="destructive" loading={busy} onClick={() => setBusy(true)}>Delete 12 records</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export const AlertBusyAndError = () => (
  <div className="flex flex-wrap gap-inline-gap"><Alert /><Alert startBusy /><Alert startError /></div>
);
