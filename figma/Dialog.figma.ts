// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-937
// source=src/components/ui/dialog.tsx
// component=Dialog
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "confirm": "confirm", "form": "form", "alert": "alert", "alert-busy": "alert-busy", "alert-error": "alert-error" })
const title = instance.getString(type === 'form' ? 'Title form' : 'Title')
const description = instance.getString(type === 'form' ? 'Description form' : 'Description')
const flags = type === 'alert-busy' ? ' alert busy' : type.startsWith('alert') ? ' alert' : ''
const busy = type === 'alert-busy' ? ' loading' : ''

export default {
  example: figma.code`<Dialog>
  <DialogContent${flags}>
    <DialogHeader>
      <DialogTitle>${title}</DialogTitle>
      <DialogDescription>${description}</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
      <Button${busy}>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  imports: ['import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"', 'import { Button } from "@/components/ui/button"'],
  id: 'dialog',
  metadata: { nestable: true },
}
