import { Field, FieldDescription, FieldError, FieldLabel } from '../src/components/ui/field';
import { Textarea } from '../src/components/ui/textarea';

const col = 'flex flex-col gap-section-gap';
const box = { maxWidth: 'var(--size-measure)' };

export default { title: 'Components/Textarea', component: Textarea };

export const States = () => (
  <div className={col} style={box}>
    <Field>
      <FieldLabel htmlFor="ta-brief">Instructions</FieldLabel>
      <Textarea id="ta-brief" placeholder="Reconcile last week's invoices" aria-describedby="ta-brief-help" />
      <FieldDescription id="ta-brief-help">Include which records the agent may change.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel htmlFor="ta-reason">Reason for rejecting</FieldLabel>
      <Textarea id="ta-reason" aria-invalid aria-describedby="ta-reason-error" />
      <FieldError id="ta-reason-error">Say what the agent should change.</FieldError>
    </Field>
    <Field>
      <FieldLabel htmlFor="ta-log">Run summary</FieldLabel>
      <Textarea id="ta-log" readOnly defaultValue="Matched 228 of 240 invoices." />
    </Field>
    <Field data-disabled="true">
      <FieldLabel htmlFor="ta-off">Notes</FieldLabel>
      <Textarea id="ta-off" disabled defaultValue="Locked while the run is active." />
    </Field>
  </div>
);
