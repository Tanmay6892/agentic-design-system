import { Button } from '../src/components/ui/button';
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '../src/components/ui/drawer';

export default { title: 'Components/Drawer', component: Drawer };

export const Bottom = () => (
  <Drawer direction="bottom">
    <DrawerTrigger asChild><Button variant="outline">Open bottom drawer</Button></DrawerTrigger>
    <DrawerContent>
      <DrawerHeader><DrawerTitle>March matching</DrawerTitle><DrawerDescription>238 matched, 2 need your decision.</DrawerDescription></DrawerHeader>
      <DrawerFooter><DrawerClose asChild><Button variant="outline">Later</Button></DrawerClose><Button>Review 2 invoices</Button></DrawerFooter>
    </DrawerContent>
  </Drawer>
);
export const Right = () => (
  <Drawer direction="right">
    <DrawerTrigger asChild><Button variant="outline">Open right drawer</Button></DrawerTrigger>
    <DrawerContent>
      <DrawerHeader><DrawerTitle>March matching</DrawerTitle><DrawerDescription>238 matched, 2 need your decision.</DrawerDescription></DrawerHeader>
      <DrawerFooter><DrawerClose asChild><Button variant="outline">Later</Button></DrawerClose><Button>Review 2 invoices</Button></DrawerFooter>
    </DrawerContent>
  </Drawer>
);
