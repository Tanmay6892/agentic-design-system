// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-538
// source=src/components/ui/tabs.tsx
// component=TabsTrigger
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const disabled = instance.getEnum('State', { "default": "", "active": "", "hover": "", "focus": "", "disabled": " disabled" })

export default {
  example: figma.code`<TabsTrigger value="${label}"${disabled}>${label}</TabsTrigger>`,
  imports: ['import { TabsTrigger } from "@/components/ui/tabs"'],
  id: 'tabs-trigger',
  metadata: { nestable: true },
}
