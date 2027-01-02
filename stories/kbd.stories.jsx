import { Kbd, KbdGroup } from '../src/components/ui/kbd';

export default { title: 'Components/Kbd', component: Kbd };

export const Keys = () => (
  <p className="flex flex-wrap items-center gap-inline-gap type-body-dense">Press <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup> to search, <Kbd>Esc</Kbd> to close.</p>
);
