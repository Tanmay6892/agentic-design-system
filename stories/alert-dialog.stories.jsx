import { TriangleAlert } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger } from '../src/components/ui/alert-dialog';
import { Button } from '../src/components/ui/button';

export default { title: 'Components/AlertDialog', component: AlertDialog };

const Confirm = ({ size, open }) => (
  <AlertDialog defaultOpen={open}>
    <AlertDialogTrigger asChild><Button variant="destructive">Delete records</Button></AlertDialogTrigger>
    <AlertDialogContent size={size}>
      <AlertDialogHeader>
        <AlertDialogMedia><TriangleAlert /></AlertDialogMedia>
        <AlertDialogTitle>Delete 12 draft records?</AlertDialogTitle>
        <AlertDialogDescription>This can't be undone.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Keep records</AlertDialogCancel>
        <AlertDialogAction variant="destructive">Delete 12 records</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

export const Destructive = () => <div><Confirm /></div>;
export const Small = () => <div><Confirm size="sm" /></div>;
