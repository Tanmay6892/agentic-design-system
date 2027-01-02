// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=28-1077
// source=src/components/ui/calendar.tsx
// component=Calendar
import figma from 'figma'
const instance = figma.selectedInstance

const mode = instance.getEnum('Variant', { "single": "single", "range": "range", "dropdown": "single" })
const caption = instance.getEnum('Variant', { "single": "", "range": "", "dropdown": " captionLayout=\"dropdown\"" })

export default {
  example: figma.code`<Calendar mode="${mode}"${caption} />`,
  imports: ['import { Calendar } from "@/components/ui/calendar"'],
  id: 'calendar',
  metadata: { nestable: true },
}
