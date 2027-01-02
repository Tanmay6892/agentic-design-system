import { Progress } from '../src/components/ui/progress';

export default { title: 'Components/Progress', component: Progress };

const Row = ({ id, label, text, ...props }) => (
  <div className="flex flex-col gap-inline-gap" style={{ maxWidth: '24rem' }}>
    <div className="flex flex-wrap justify-between gap-inline-gap type-body-dense">
      <span id={id}>{label}</span>
      <span className="text-muted-foreground tabular-nums">{text}</span>
    </div>
    <Progress aria-labelledby={id} {...props} />
  </div>
);

export const States = () => (
  <div className="flex flex-col gap-section-gap">
    <Row id="p-none" label="Queued" text="0 of 240" value={0} max={240} />
    <Row id="p-half" label="Matching invoices" text="120 of 240" value={120} max={240} />
    <Row id="p-full" label="Matched" text="240 of 240" value={240} max={240} />
    <Row id="p-unknown" label="Reading files" text="Amount unknown" value={null} />
  </div>
);
