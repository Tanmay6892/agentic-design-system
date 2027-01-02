// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=34-601
// source=src/components/ui/empty.tsx
// component=Empty
import figma from 'figma'
const instance = figma.selectedInstance

const border = instance.getEnum('Border', { "true": " className=\"border\"", "false": "" })
const media = instance.getBoolean('Show media')
const showDescription = instance.getBoolean('Show description')
const content = instance.getBoolean('Show content')
const title = instance.getString('Title')
const description = instance.getString('Description')
let glyph
const glyphNode = instance.getInstanceSwap('Icon')
if (glyphNode && glyphNode.type === 'INSTANCE') glyph = glyphNode.executeTemplate().example

export default {
  example: figma.code`<Empty${border}>
  <EmptyHeader>
    ${media ? figma.code`<EmptyMedia variant="icon">${glyph}</EmptyMedia>` : ''}
    <EmptyTitle>${title}</EmptyTitle>
    ${showDescription ? '<EmptyDescription>' + description + '</EmptyDescription>' : ''}
  </EmptyHeader>
  ${content ? '<EmptyContent><Button>Start</Button></EmptyContent>' : ''}
</Empty>`,
  imports: ['import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from "@/components/ui/empty"', 'import { Button } from "@/components/ui/button"'],
  id: 'empty',
  metadata: { nestable: true },
}
