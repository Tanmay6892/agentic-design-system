import { Button } from '../src/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '../src/components/ui/sheet';

export default { title: 'Components/Sheet', component: Sheet };

const Example = ({ side, open }) => (
  <Sheet defaultOpen={open}>
    <SheetTrigger asChild><Button variant="outline">Open {side} sheet</Button></SheetTrigger>
    <SheetContent side={side}>
      <SheetHeader>
        <SheetTitle>March matching</SheetTitle>
        <SheetDescription>What the agent did and what is left for you.</SheetDescription>
      </SheetHeader>
      <p className="type-body-dense">238 of 240 invoices match the bank export. Two have no payment.</p>
      <SheetFooter>
        <SheetClose asChild><Button variant="outline">Close details</Button></SheetClose>
        <Button>Review 2 invoices</Button>
      </SheetFooter>
    </SheetContent>
  </Sheet>
);

export const Right = () => <div><Example side="right" /></div>;
export const Left = () => <div><Example side="left" /></div>;
export const Bottom = () => <div><Example side="bottom" /></div>;
