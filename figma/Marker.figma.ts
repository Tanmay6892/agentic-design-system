// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=36-610
// source=src/components/ui/marker.tsx
// component=Marker
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { "default": "default", "separator": "separator", "border": "border", "button": "default" })
const child = instance.getEnum('Variant', { "default": "", "separator": "", "border": "", "button": " asChild" })
const open = instance.getEnum('Variant', { "default": "", "separator": "", "border": "", "button": "<button type=\"button\">" })
const close = instance.getEnum('Variant', { "default": "", "separator": "", "border": "", "button": "</button>" })
const showIcon = instance.getBoolean('Show icon')
const content = instance.getString('Content')

export default {
  example: figma.code`<Marker variant="${variant}"${child}>
  ${open}${showIcon ? '<MarkerIcon><Check /></MarkerIcon>' : ''}<MarkerContent>${content}</MarkerContent>${close}
</Marker>`,
  imports: ['import { Marker, MarkerIcon, MarkerContent } from "@/components/ui/marker"', 'import { Check } from "lucide-react"'],
  id: 'marker',
  metadata: { nestable: true },
}
