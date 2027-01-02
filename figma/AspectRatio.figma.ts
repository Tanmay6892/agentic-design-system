// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=24-1422
// source=src/components/ui/aspect-ratio.tsx
// component=AspectRatio
import figma from 'figma'
const instance = figma.selectedInstance

const ratio = instance.getEnum('Ratio', { "16:9": "16 / 9", "4:3": "4 / 3", "1:1": "1" })
const placeholder = instance.getString('Placeholder')

export default {
  example: figma.code`<AspectRatio ratio={${ratio}}>
  {/* ${placeholder} */}
</AspectRatio>`,
  imports: ['import { AspectRatio } from "@/components/ui/aspect-ratio"'],
  id: 'aspectratio',
  metadata: { nestable: true },
}
