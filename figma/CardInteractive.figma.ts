// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=29-153
// source=src/components/ui/card.tsx
// component=Card
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { "default": "default", "sm": "sm" })
const selected = instance.getEnum('Selected', { "false": "", "true": " selected" })
const title = instance.getString('Title')
const description = instance.getString('Description')

export default {
  example: figma.code`<Card size="${size}" interactive${selected} asChild>
  <button type="button">
    <CardHeader>
      <CardTitle>${title}</CardTitle>
      <CardDescription>${description}</CardDescription>
    </CardHeader>
  </button>
</Card>`,
  imports: ['import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"'],
  id: 'card-interactive',
  metadata: { nestable: true },
}
