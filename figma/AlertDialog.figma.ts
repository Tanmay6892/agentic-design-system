// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=24-751
// source=src/components/ui/alert-dialog.tsx
// component=AlertDialog
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { "default": "default", "sm": "sm" })
const title = instance.getString('Title')
const description = instance.getString('Description')
const media = instance.getBoolean('Media')

export default {
  example: figma.code`<AlertDialog>
  <AlertDialogContent size="${size}">
    <AlertDialogHeader>
      ${media ? '<AlertDialogMedia><TriangleAlert /></AlertDialogMedia>' : ''}
      <AlertDialogTitle>${title}</AlertDialogTitle>
      <AlertDialogDescription>${description}</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  imports: ['import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog"', 'import { TriangleAlert } from "lucide-react"'],
  id: 'alertdialog',
  metadata: { nestable: true },
}
