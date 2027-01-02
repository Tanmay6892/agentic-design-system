import { Skeleton } from '../src/components/ui/skeleton';

export default { title: 'Components/Skeleton', component: Skeleton };

export const Record = () => (
  <div role="region" aria-label="Loading record" aria-busy="true" className="flex max-w-(--size-measure) items-center gap-stack-gap">
    <Skeleton className="size-(--size-control-lg) shrink-0 rounded-full" />
    <div className="flex flex-1 flex-col gap-inline-gap">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  </div>
);
