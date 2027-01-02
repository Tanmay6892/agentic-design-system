// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=36-585
// source=src/components/ui/kbd.tsx
// component=KbdGroup
import figma from 'figma'

export default {
  example: figma.code`<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
  imports: ['import { KbdGroup, Kbd } from "@/components/ui/kbd"'],
  id: 'kbd-group',
  metadata: { nestable: true },
}
