import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '../src/components/ui/input-otp';

export default { title: 'Components/InputOTP', component: InputOTP };

const slots = (from, invalid) => <InputOTPGroup>{[0, 1, 2].map((i) => <InputOTPSlot key={i} index={from + i} aria-invalid={invalid} />)}</InputOTPGroup>;
export const Code = () => <InputOTP maxLength={6} aria-label="Six digit code">{slots(0)}<InputOTPSeparator />{slots(3)}</InputOTP>;
export const Invalid = () => <InputOTP maxLength={6} aria-label="Six digit code" aria-invalid="true" defaultValue="123456">{slots(0, true)}<InputOTPSeparator />{slots(3, true)}</InputOTP>;
