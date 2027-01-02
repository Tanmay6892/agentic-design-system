import { Checkbox } from '../src/components/ui/checkbox';
import { Field, FieldError, FieldLabel } from '../src/components/ui/field';

const col = 'flex flex-col gap-stack-gap';

export default { title: 'Components/Checkbox', component: Checkbox };

const Row = ({ id, label, disabled, ...props }) => (
  <Field orientation="horizontal" data-disabled={disabled || undefined}>
    <Checkbox id={id} disabled={disabled} {...props} />
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
  </Field>
);

export const States = () => (
  <div className={col}>
    <Row id="c1" label="Unchecked" />
    <Row id="c2" label="Checked" defaultChecked />
    <Row id="c3" label="Some records selected" defaultChecked="indeterminate" />
    <Row id="c4" label="Disabled" disabled />
    <Row id="c5" label="Disabled and checked" disabled defaultChecked />
    <Row id="c6" label="I understand this can't be undone" aria-invalid aria-describedby="c6-error" />
    <FieldError id="c6-error">Confirm before you continue.</FieldError>
  </div>
);

export const Matrix = () => (
  <div className="flex flex-col gap-stack-gap">
    {[false, true, 'indeterminate'].flatMap((checked) => [['default', {}], ['disabled', { disabled: true }], ['invalid', { 'aria-invalid': true }]].map(([name, p]) => {
      const id = `m-${String(checked)}-${name}`;
      return (
        <Field key={id} orientation="horizontal" data-disabled={p.disabled || undefined}>
          <Checkbox id={id} defaultChecked={checked} {...p} />
          <FieldLabel htmlFor={id}>{checked === true ? 'Checked' : checked || 'Unchecked'}, {name}</FieldLabel>
        </Field>
      );
    }))}
  </div>
);
