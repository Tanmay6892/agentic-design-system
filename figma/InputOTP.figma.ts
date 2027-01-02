// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=34-956
// source=src/components/ui/input-otp.tsx
// component=InputOTP
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "empty": "", "active": "", "filled": "", "invalid": " aria-invalid", "disabled": " disabled" })

export default {
  example: figma.code`<InputOTP maxLength={6} aria-label="Verification code"${state}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
  imports: ['import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"'],
  id: 'input-otp',
  metadata: { nestable: true },
}
