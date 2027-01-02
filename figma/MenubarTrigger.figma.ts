// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=36-617
// source=src/components/ui/menubar.tsx
// component=MenubarTrigger
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const state = instance.getEnum('State', { "default": "", "open": "", "disabled": " disabled" })

export default {
  example: figma.code`<MenubarTrigger${state}>${label}</MenubarTrigger>`,
  imports: ['import { MenubarTrigger } from "@/components/ui/menubar"'],
  id: 'menubar-trigger',
  metadata: { nestable: true },
}
