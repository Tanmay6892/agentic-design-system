// Adapted from shadcn/ui NativeSelect (MIT). The browser's own picker: best on phones and for long lists.
import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/cn';

const sizes = { sm: 'h-(--size-control-sm)', default: 'h-(--native-select-height)', lg: 'h-(--size-control-lg)' };

// `size` replaces the native list-box attribute.
function NativeSelect({ className, size = 'default', ...props }: Omit<React.ComponentProps<'select'>, 'size'> & { size?: keyof typeof sizes }) {
  return (
    <span data-slot="native-select-wrapper" className={cn('relative inline-block w-fit max-w-full has-[select:disabled]:opacity-disabled', className)}>
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          'w-full min-w-0 appearance-none py-0 pl-(--native-select-padding-x) pr-[calc(var(--size-icon)+2*var(--native-select-padding-x))]',
          'rounded-(--native-select-radius) border-(length:--border-width-default) border-input bg-background text-foreground type-body md:type-body-dense transition-feedback',
          'enabled:hover:border-muted-foreground disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:enabled:hover:border-destructive',
          sizes[size],
        )}
        {...props}
      />
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-(--native-select-padding-x) size-(--size-icon) -translate-y-1/2 text-muted-foreground" />
    </span>
  );
}

function NativeSelectOption(props: React.ComponentProps<'option'>) {
  return <option data-slot="native-select-option" {...props} />;
}

function NativeSelectOptGroup(props: React.ComponentProps<'optgroup'>) {
  return <optgroup data-slot="native-select-optgroup" {...props} />;
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
