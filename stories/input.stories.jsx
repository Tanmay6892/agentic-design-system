import { Field, FieldDescription, FieldError, FieldLabel } from '../src/components/ui/field';
import { Input } from '../src/components/ui/input';

const col = 'flex flex-col gap-section-gap';
const box = { maxWidth: 'var(--size-measure)' };

export default { title: 'Components/Input', component: Input };

export const States = () => (
  <div className={col} style={box}>
    <Field>
      <FieldLabel htmlFor="name">Agent name</FieldLabel>
      <Input id="name" placeholder="Invoice reconciler" aria-describedby="name-help" />
      <FieldDescription id="name-help">Shown in run history.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel htmlFor="limit">Spending limit</FieldLabel>
      <Input id="limit" defaultValue="-5" aria-invalid aria-describedby="limit-error" />
      <FieldError id="limit-error">Enter a limit of 0 or more.</FieldError>
    </Field>
    <Field data-disabled="true">
      <FieldLabel htmlFor="id">Workspace ID</FieldLabel>
      <Input id="id" defaultValue="ws-2041" disabled />
    </Field>
    <Field>
      <FieldLabel htmlFor="file">Instructions file</FieldLabel>
      <Input id="file" type="file" />
    </Field>
  </div>
);
