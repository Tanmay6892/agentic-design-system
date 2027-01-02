import { AspectRatio } from '../src/components/ui/aspect-ratio';

export default { title: 'Components/AspectRatio', component: AspectRatio };

export const Widescreen = () => (
  <div className="max-w-(--size-measure)">
    <AspectRatio ratio={16 / 9} className="flex items-center justify-center rounded-surface bg-muted type-body-dense text-muted-foreground">16 by 9 preview</AspectRatio>
  </div>
);
