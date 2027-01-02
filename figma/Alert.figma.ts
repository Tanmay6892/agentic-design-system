// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=24-640
// source=src/components/ui/alert.tsx
// component=Alert
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { "default": "default", "info": "info", "success": "success", "warning": "warning", "destructive": "destructive" })
const title = instance.getString('Title')
const description = instance.getString('Description')
const icon = instance.getBoolean('Icon')
const action = instance.getBoolean('Action')

export default {
  example: figma.code`<Alert variant="${variant}">
  ${icon ? '<Info />' : ''}
  <AlertTitle>${title}</AlertTitle>
  <AlertDescription>${description}</AlertDescription>
  ${action ? '<AlertAction><Button size="sm" variant="outline">Action</Button></AlertAction>' : ''}
</Alert>`,
  imports: ['import { Alert, AlertTitle, AlertDescription, AlertAction } from "@/components/ui/alert"', 'import { Info } from "lucide-react"', 'import { Button } from "@/components/ui/button"'],
  id: 'alert',
  metadata: { nestable: true },
}
