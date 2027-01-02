import { Slider } from '../src/components/ui/slider';

export default { title: 'Components/Slider', component: Slider };

export const Single = () => (
  <div className="max-w-(--size-measure) type-body-dense"><p>Match tolerance</p><Slider defaultValue={[20]} thumbLabels={['Match tolerance']} valueText={(v) => `${v} percent`} /></div>
);
export const Range = () => (
  <div className="max-w-(--size-measure) type-body-dense"><p>Invoice amount</p><Slider defaultValue={[25, 75]} thumbLabels={['Lowest amount', 'Highest amount']} /></div>
);
export const Disabled = () => <div className="max-w-(--size-measure)"><Slider disabled defaultValue={[40]} thumbLabels={['Locked value']} /></div>;
export const Vertical = () => <div style={{ height: 200 }}><Slider orientation="vertical" defaultValue={[60]} thumbLabels={['Level']} /></div>;
