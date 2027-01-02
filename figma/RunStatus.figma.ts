// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-614
// source=src/components/ui/run-status.tsx
// component=RunStatus
import figma from 'figma'
const instance = figma.selectedInstance

const status = instance.getEnum('Status', { "queued": "queued", "running": "running", "waiting": "waiting", "done": "done", "failed": "failed", "stopped": "stopped" })
const detail = instance.getBoolean('Show detail') ? ' detail="' + instance.getString('Detail ' + status) + '"' : ''
const stop = ['queued', 'running', 'waiting'].includes(status) ? ' onStop={stopRun}' : ''

export default {
  example: figma.code`<RunStatus status="${status}"${detail}${stop} />`,
  imports: ['import { RunStatus } from "@/components/ui/run-status"'],
  id: 'run-status',
  metadata: { nestable: true },
}
