import { Field, FieldLabel } from '../src/components/ui/field';
import { Switch } from '../src/components/ui/switch';

export default { title: 'Components/Switch', component: Switch };

export const States = () => (
  <div className="flex flex-col gap-stack-gap">
    {[['sw-off', 'Off', {}], ['sw-on', 'On', { defaultChecked: true }], ['sw-load-off', 'Saving, off', { loading: true }], ['sw-load-on', 'Saving, on', { loading: true, checked: true }], ['sw-dis-off', 'Disabled, off', { disabled: true }], ['sw-dis-on', 'Disabled, on', { disabled: true, defaultChecked: true }]].map(([id, label, p]) => (
      <Field key={id} orientation="horizontal" data-disabled={p.disabled || undefined}>
        <Switch id={id} {...p} />
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
      </Field>
    ))}
  </div>
);
