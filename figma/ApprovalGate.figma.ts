// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=24-1393
// source=src/components/ui/approval-gate.tsx
// component=ApprovalGate
import figma from 'figma'
const instance = figma.selectedInstance

const status = instance.getEnum('Status', { "pending": "pending", "submitting": "submitting", "approved": "approved", "rejected": "rejected" })
const irr = instance.getEnum('Irreversible', { true: true, false: false })
const irreversible = irr ? ' irreversible' : ''
const title = instance.getString(irr ? 'Title irreversible' : 'Title')
const affects = instance.getString(irr ? 'Affects irreversible' : 'Affects')
const reversibility = instance.getString(irr ? 'Reversibility irreversible' : 'Reversibility')
const showError = instance.getBoolean('Show error')
const error = showError ? ' error="' + instance.getString('Error text') + '"' : ''

export default {
  example: figma.code`<ApprovalGate
  status="${status}"${irreversible}
  title="${title}"
  affects="${affects}"
  reversibility="${reversibility}"
  confirmLabel="Name the action"${error}
  onApprove={approve}
  onReject={reject}
/>`,
  imports: ['import { ApprovalGate } from "@/components/ui/approval-gate"'],
  id: 'approvalgate',
  metadata: { nestable: true },
}
