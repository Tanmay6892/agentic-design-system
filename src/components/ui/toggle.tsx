'use client';

// Adapted from shadcn/ui Toggle (MIT). A button that stays pressed. Keep its label the same in both states.
import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { Toggle as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';
import { toggleVariants } from './toggle-variants';

function Toggle({ className, variant = 'default', size = 'default', ...props }: React.ComponentProps<typeof Primitive.Root> & VariantProps<typeof toggleVariants>) {
  return <Primitive.Root data-slot="toggle" className={cn(toggleVariants({ variant, size }), className)} {...props} />;
}

export { Toggle, toggleVariants };
