import { ScrollArea } from '../src/components/ui/scroll-area';

export default { title: 'Components/ScrollArea', component: ScrollArea };

export const Vertical = () => (
  <ScrollArea label="Run log" className="h-(--size-listbox-max) max-w-(--size-measure) rounded-control border-(length:--border-width-default) border-border">
    <ul className="p-surface-padding type-body-dense">{Array.from({ length: 30 }, (_, i) => <li key={i}>Checked invoice INV-{1000 + i} against the bank export</li>)}</ul>
  </ScrollArea>
);
export const Horizontal = () => (
  <ScrollArea orientation="horizontal" label="Source files" className="max-w-(--size-measure) rounded-control border-(length:--border-width-default) border-border">
    <div className="flex w-max gap-stack-gap p-surface-padding type-body-dense">{['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August'].map((m) => <span key={m} className="whitespace-nowrap">{m}.xlsx</span>)}</div>
  </ScrollArea>
);
