// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-268
// source=src/components/ui/spinner.tsx
// component=Spinner
import figma from 'figma'
const instance = figma.selectedInstance

const text = instance.getString('Text')

export default {
  example: figma.code`<div role="status">
  <Spinner aria-hidden="true" /> ${text}
</div>`,
  imports: ['import { Spinner } from "@/components/ui/spinner"'],
  id: 'spinner-with-text',
  metadata: { nestable: true },
}
