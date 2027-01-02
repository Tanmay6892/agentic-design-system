import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '../src/components/ui/native-select';

export default { title: 'Components/NativeSelect', component: NativeSelect };

const options = <NativeSelectOptGroup label="Access"><NativeSelectOption value="read">Read only</NativeSelectOption><NativeSelectOption value="draft">Create drafts</NativeSelectOption></NativeSelectOptGroup>;
export const States = () => (
  <div className="flex flex-wrap gap-stack-gap">
    <NativeSelect aria-label="Agent access">{options}</NativeSelect>
    <NativeSelect aria-label="Invalid access" aria-invalid="true">{options}</NativeSelect>
    <NativeSelect aria-label="Locked access" disabled>{options}</NativeSelect>
    <NativeSelect aria-label="Dense access" size="sm">{options}</NativeSelect>
  </div>
);
