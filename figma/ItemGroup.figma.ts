// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=36-526
// source=src/components/ui/item.tsx
// component=ItemGroup
import figma from 'figma'

export default {
  example: figma.code`<ItemGroup>
  <Item><ItemContent><ItemTitle>First item</ItemTitle></ItemContent></Item>
  <ItemSeparator />
  <Item><ItemContent><ItemTitle>Second item</ItemTitle></ItemContent></Item>
</ItemGroup>`,
  imports: ['import { ItemGroup, Item, ItemContent, ItemTitle, ItemSeparator } from "@/components/ui/item"'],
  id: 'item-group',
  metadata: { nestable: true },
}
