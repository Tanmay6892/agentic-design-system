import { Field, FieldError, FieldLabel } from '../src/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from '../src/components/ui/select';

const col = 'flex flex-col gap-section-gap';
const box = { maxWidth: 'var(--size-measure)' };

export default { title: 'Components/Select', component: Select };

const Example = ({ id, label, error, trigger = {}, ...props }) => (
  <Field data-disabled={props.disabled || undefined}>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <Select {...props}>
      <SelectTrigger id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} {...trigger}>
        <SelectValue placeholder="Choose access" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Agent access</SelectLabel>
          <SelectItem value="read">Read only</SelectItem>
          <SelectItem value="draft">Create drafts</SelectItem>
          <SelectSeparator />
          <SelectItem value="write">Edit records</SelectItem>
          <SelectItem value="delete" disabled>Delete records (admin only)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
    <FieldError id={`${id}-error`}>{error}</FieldError>
  </Field>
);

export const States = () => (
  <div className={col} style={box}>
    <Example id="sel-empty" label="Permission" />
    <Example id="sel-filled" label="Default permission" defaultValue="read" />
    <Example id="sel-invalid" label="Required permission" error="Choose what the agent may do." />
    <Example id="sel-disabled" label="Locked permission" defaultValue="draft" disabled />
  </div>
);

export const Sizes = () => (
  <div className={col} style={box}>
    {['sm', 'default', 'lg'].map((size) => <Example key={size} id={`sel-${size}`} label={`Size ${size}`} trigger={{ size }} />)}
  </div>
);
