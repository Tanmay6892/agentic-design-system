// Adapted from shadcn/ui Spinner (MIT). Work in progress with no known length. Use Progress when it is known.
import * as React from 'react';
import { LoaderCircle } from 'lucide-react';
import { cn } from '../../lib/cn';

function Spinner({ className, ...props }: React.ComponentProps<'svg'>) {
  return <LoaderCircle data-slot="spinner" role="status" aria-label="Loading" className={cn('size-(--spinner-size) shrink-0 motion-safe:animate-spin', className)} {...props} />;
}

export { Spinner };
