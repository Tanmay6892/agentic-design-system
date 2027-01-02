import { LoaderCircle } from 'lucide-react';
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

export const Sizes = () => (
  <div className={col} style={box}>
    {['sm', 'default', 'lg'].map((s) => <Input key={s} size={s} aria-label={`Size ${s}`} placeholder={`Size ${s}`} />)}
  </div>
);

export const ReadOnlyRequiredChecking = () => (
  <div className={col} style={box}>
    <Field>
      <FieldLabel htmlFor="key">Run ID</FieldLabel>
      <Input id="key" defaultValue="run-8812" readOnly />
    </Field>
    <Field>
      <FieldLabel htmlFor="owner" required>Owner</FieldLabel>
      <Input id="owner" required />
    </Field>
    <Field>
      <FieldLabel htmlFor="check">Agent name</FieldLabel>
      <Input id="check" defaultValue="Invoice reconciler" aria-describedby="check-status" />
      <FieldDescription id="check-status" role="status" className="flex items-center gap-inline-gap">
        <LoaderCircle aria-hidden="true" className="size-icon animate-spin motion-reduce:animate-none" /> Checking the name…
      </FieldDescription>
    </Field>
  </div>
);
