// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=36-525
// source=src/components/ui/item.tsx
// component=Item
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { "default": "default", "outline": "outline", "muted": "muted" })
const size = instance.getEnum('Size', { "default": "default", "xs": "xs" })
const media = instance.getBoolean('Show media')
const showDescription = instance.getBoolean('Show description')
const action = instance.getBoolean('Show action')
const chevron = instance.getBoolean('Show chevron')
const title = instance.getString('Title')
const description = instance.getString('Description')
let glyph
const glyphNode = instance.getInstanceSwap('Icon')
if (glyphNode && glyphNode.type === 'INSTANCE') glyph = glyphNode.executeTemplate().example

export default {
  example: figma.code`<Item variant="${variant}" size="${size}">
  ${media ? figma.code`<ItemMedia variant="icon">${glyph}</ItemMedia>` : ''}
  <ItemContent>
    <ItemTitle>${title}</ItemTitle>
    ${showDescription ? '<ItemDescription>' + description + '</ItemDescription>' : ''}
  </ItemContent>
  ${action ? '<ItemActions><Button variant="outline" size="sm">Action</Button></ItemActions>' : ''}
  ${chevron ? '<ChevronRight />' : ''}
</Item>`,
  imports: ['import { Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions } from "@/components/ui/item"', 'import { Button } from "@/components/ui/button"', 'import { ChevronRight } from "lucide-react"'],
  id: 'item',
  metadata: { nestable: true },
}
