// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=28-435
// source=src/components/ui/calendar.tsx
// component=Calendar
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "default": "default", "today": "today", "outside": "outside", "disabled": "disabled", "outside-disabled": "outside-disabled", "selected": "selected", "today-selected": "today-selected", "range-start": "range-start", "range-middle": "range-middle", "range-end": "range-end" })
const mode = type.startsWith('range') ? 'range' : 'single'
const day = instance.getString(type === 'today' || type === 'today-selected' ? 'Today' : 'Day')

export default {
  example: figma.code`{/* Day ${day}: ${type}. Days are drawn by Calendar. */}
<Calendar mode="${mode}" />`,
  imports: ['import { Calendar } from "@/components/ui/calendar"'],
  id: 'calendar-day',
  metadata: { nestable: true },
}
