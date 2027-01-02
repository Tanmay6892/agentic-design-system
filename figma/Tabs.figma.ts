// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-585
// source=src/components/ui/tabs.tsx
// component=Tabs
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { "default": "default", "line": "line" })
const orientation = instance.getEnum('Orientation', { "horizontal": "horizontal", "vertical": "vertical" })
const content = instance.getString('Content')

export default {
  example: figma.code`<Tabs defaultValue="first" orientation="${orientation}">
  <TabsList variant="${variant}">
    <TabsTrigger value="first">First</TabsTrigger>
    <TabsTrigger value="second">Second</TabsTrigger>
  </TabsList>
  <TabsContent value="first">${content}</TabsContent>
</Tabs>`,
  imports: ['import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"'],
  id: 'tabs',
  metadata: { nestable: true },
}
