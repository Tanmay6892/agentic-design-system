// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-921
// source=src/components/ui/sheet.tsx
// component=Sheet
import figma from 'figma'
const instance = figma.selectedInstance

const side = instance.getEnum('Side', { "right": "right", "left": "left", "top": "top", "bottom": "bottom" })
const title = instance.getString('Title')
const description = instance.getString('Description')
const body = instance.getString('Body')

export default {
  example: figma.code`<Sheet>
  <SheetContent side="${side}">
    <SheetHeader>
      <SheetTitle>${title}</SheetTitle>
      <SheetDescription>${description}</SheetDescription>
    </SheetHeader>
    ${body}
  </SheetContent>
</Sheet>`,
  imports: ['import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"'],
  id: 'sheet',
  metadata: { nestable: true },
}
