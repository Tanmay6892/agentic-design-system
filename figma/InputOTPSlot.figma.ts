// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=34-839
// source=src/components/ui/input-otp.tsx
// component=InputOTPSlot
import figma from 'figma'
const instance = figma.selectedInstance

const index = instance.getEnum('Position', { "first": "0", "middle": "1", "last": "5" })
const state = instance.getEnum('State', { "default": "", "active": "", "invalid": " aria-invalid" })

export default {
  example: figma.code`<InputOTPSlot index={${index}}${state} />`,
  imports: ['import { InputOTPSlot } from "@/components/ui/input-otp"'],
  id: 'input-otp-slot',
  metadata: { nestable: true },
}
