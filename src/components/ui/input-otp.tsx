'use client';

// Adapted from shadcn/ui InputOTP (MIT). A one-time code in separate boxes, typed into one real field.
import * as React from 'react';
import { OTPInput, OTPInputContext } from 'input-otp';
import { Minus } from 'lucide-react';
import { cn } from '../../lib/cn';

// Needs an aria-label or a visible label. Paste and browser code autofill work.
function InputOTP({ className, containerClassName, value, defaultValue, onChange, ...props }: React.ComponentProps<typeof OTPInput> & { containerClassName?: string }) {
  // input-otp always sets `value` on its field and also passes `defaultValue` through, which React rejects.
  // Holding the uncontrolled value here means only `value` ever reaches the field.
  const [own, setOwn] = React.useState(() => String(defaultValue ?? ''));
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn('flex w-full max-w-fit items-center gap-inline-gap has-disabled:opacity-disabled', containerClassName)}
      spellCheck={false}
      // the slots show focus; the real field is invisible
      className={cn('forced-color-adjust-none disabled:cursor-not-allowed focus-visible:outline-hidden!', className)}
      {...(props as React.ComponentProps<typeof OTPInput>)}
      value={value ?? own}
      onChange={(next: string) => {
        setOwn(next);
        onChange?.(next);
      }}
    />
  );
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="input-otp-group" className={cn('flex min-w-0 items-center', className)} {...props} />;
}

function InputOTPSlot({ index, className, ...props }: React.ComponentProps<'div'> & { index: number }) {
  const slot = React.useContext(OTPInputContext)?.slots[index];
  return (
    <div
      data-slot="input-otp-slot"
      data-active={slot?.isActive}
      className={cn(
        'relative flex h-(--input-otp-slot-size) w-(--input-otp-slot-size) min-w-0 items-center justify-center bg-background type-body tabular-nums',
        'border-y-(length:--border-width-default) border-r-(length:--border-width-default) border-input first:rounded-l-(--input-otp-radius) first:border-l-(length:--border-width-default) last:rounded-r-(--input-otp-radius)',
        'aria-invalid:border-destructive data-[active=true]:z-sticky data-[active=true]:outline-(length:--border-width-focus) data-[active=true]:outline-ring data-[active=true]:outline-solid',
        className,
      )}
      {...props}
    >
      {slot?.char}
      {slot?.hasFakeCaret && <span aria-hidden="true" className="pointer-events-none absolute h-(--size-icon) w-(--border-width-default) animate-pulse bg-foreground motion-reduce:animate-none" />}
    </div>
  );
}

function InputOTPSeparator({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="input-otp-separator" aria-hidden="true" className={cn('flex shrink items-center [&_svg]:size-(--size-icon)', className)} {...props}>
      <Minus />
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
