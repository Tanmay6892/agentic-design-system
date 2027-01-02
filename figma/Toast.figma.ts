// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-393
// source=src/components/ui/sonner.tsx
// component=toast
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "default": "default", "success": "success", "info": "info", "warning": "warning", "error": "error", "loading": "loading" })
const method = type === 'default' ? '' : '.' + type
const title = instance.getString('Title ' + type)
const description = instance.getBoolean('Show description ' + type) ? "\n  description: '" + instance.getString('Description ' + type) + "'," : ''
const action = instance.getBoolean('Show action ' + type) ? "\n  action: { label: '" + instance.getString('Action ' + type) + "', onClick: handleAction }," : ''

export default {
  example: figma.code`toast${method}('${title}', {${description}${action}
})`,
  imports: ['import { toast } from "sonner"'],
  id: 'toast',
  metadata: { nestable: true },
}
