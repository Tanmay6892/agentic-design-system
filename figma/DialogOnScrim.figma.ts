// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-938
// source=src/components/ui/dialog.tsx
// component=Dialog
import figma from 'figma'

export default {
  example: figma.code`<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader><DialogTitle>Dialog title</DialogTitle></DialogHeader>
  </DialogContent>
</Dialog>`,
  imports: ['import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"'],
  id: 'dialog-on-scrim',
  metadata: { nestable: true },
}
