import { Separator } from '../src/components/ui/separator';

export default { title: 'Components/Separator', component: Separator };

export const Horizontal = () => (
  <div className="max-w-(--size-measure) type-body-dense"><p className="pb-inline-gap">238 invoices matched.</p><Separator /><p className="pt-inline-gap">2 need your decision.</p></div>
);
export const Vertical = () => (
  <div className="flex items-center gap-stack-gap type-body-dense"><span>Run 14</span><Separator orientation="vertical" /><span>Finance agent</span><Separator orientation="vertical" /><span>2 min</span></div>
);
