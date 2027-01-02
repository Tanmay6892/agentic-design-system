import { Bold, Pin } from 'lucide-react';
import { Toggle } from '../src/components/ui/toggle';

export default { title: 'Components/Toggle', component: Toggle };

export const States = () => (
  <div className="flex flex-wrap items-center gap-stack-gap">
    <Toggle variant="outline"><Pin />Pin run</Toggle>
    <Toggle variant="outline" defaultPressed><Pin />Pin run</Toggle>
    <Toggle aria-label="Bold"><Bold /></Toggle>
    <Toggle variant="outline" disabled>Pin run</Toggle>
  </div>
);
export const Sizes = () => (
  <div className="flex items-center gap-stack-gap">{['sm', 'default', 'lg'].map((size) => <Toggle key={size} size={size} variant="outline">Size {size}</Toggle>)}</div>
);
