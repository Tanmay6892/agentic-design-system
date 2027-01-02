'use client';

// Adapted from shadcn/ui AspectRatio (MIT). Holds a shape while media loads, so the page does not jump.
import * as React from 'react';
import { AspectRatio as Primitive } from 'radix-ui';

function AspectRatio(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="aspect-ratio" {...props} />;
}

export { AspectRatio };
