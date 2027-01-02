import { Field, FieldDescription, FieldError, FieldLabel } from '../src/components/ui/field';
import { RadioGroup, RadioGroupItem } from '../src/components/ui/radio-group';

export default { title: 'Components/RadioGroup', component: RadioGroup };

const options = [['read', 'Read only'], ['draft', 'Create drafts'], ['write', 'Change records']];

const Group = ({ id, title, invalid, ...props }) => (
  <div className="flex flex-col gap-stack-gap">
    <div id={`${id}-title`} className="type-label">{title}</div>
    <RadioGroup aria-labelledby={`${id}-title`} aria-describedby={invalid ? `${id}-error` : undefined} {...props}>
      {options.map(([value, label]) => (
        <Field key={value} orientation="horizontal">
          <RadioGroupItem id={`${id}-${value}`} value={value} aria-invalid={invalid || undefined} />
          <FieldLabel htmlFor={`${id}-${value}`}>{label}</FieldLabel>
        </Field>
      ))}
    </RadioGroup>
    {invalid && <FieldError id={`${id}-error`}>Choose what the agent may do.</FieldError>}
  </div>
);

export const States = () => (
  <div className="flex flex-col gap-section-gap">
    <Group id="default" title="Agent permission" defaultValue="read" />
    <Group id="invalid" title="Required permission" invalid required />
    <Group id="disabled" title="Locked permission" defaultValue="draft" disabled />
  </div>
);

export const WithDescription = () => (
  <RadioGroup aria-label="Review level" defaultValue="each">
    {[['each', 'Ask before each change', 'Slower. You approve every write.'], ['batch', 'Ask once per run', 'You approve the plan, then the agent runs it.']].map(([value, label, help]) => (
      <div key={value} className="flex items-start gap-stack-gap">
        <RadioGroupItem id={value} value={value} aria-describedby={`${value}-help`} />
        <div className="flex min-w-0 flex-col gap-inline-gap">
          <FieldLabel htmlFor={value}>{label}</FieldLabel>
          <FieldDescription id={`${value}-help`}>{help}</FieldDescription>
        </div>
      </div>
    ))}
  </RadioGroup>
);
