import { ArrowRight, LoaderCircle, Search } from 'lucide-react';
import { Marker, MarkerContent, MarkerIcon } from '../src/components/ui/marker';

export default { title: 'Components/Marker', component: Marker };

export const Variants = () => (
  <div className="flex flex-col gap-stack-gap">
    <Marker role="status"><MarkerIcon><LoaderCircle className="animate-spin motion-reduce:animate-none" /></MarkerIcon><MarkerContent>Reading 3 files</MarkerContent></Marker>
    <Marker variant="separator"><MarkerContent>Today</MarkerContent></Marker>
    <Marker variant="border"><MarkerIcon><Search /></MarkerIcon><MarkerContent>Searched the finance folder</MarkerContent></Marker>
    <Marker asChild><button type="button"><MarkerContent>View the sources</MarkerContent><MarkerIcon><ArrowRight /></MarkerIcon></button></Marker>
  </div>
);
