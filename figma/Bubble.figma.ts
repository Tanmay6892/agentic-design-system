// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=26-626
// source=src/components/ui/bubble.tsx
// component=Bubble
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { "default": "default", "secondary": "secondary", "muted": "muted", "tinted": "tinted", "outline": "outline", "ghost": "ghost", "destructive": "destructive" })
const align = instance.getEnum('Align', { "start": "start", "end": "end" })
const text = instance.getString('Text')
const reaction = instance.getString('Reaction')
const reactions = instance.getBoolean('Reactions')
const bottomStart = instance.getBoolean('Reactions bottom start')
const topEnd = instance.getBoolean('Reactions top end')
const topStart = instance.getBoolean('Reactions top start')

export default {
  example: figma.code`<Bubble variant="${variant}" align="${align}">
  <BubbleContent>${text}</BubbleContent>
  ${reactions ? '<BubbleReactions>' + reaction + '</BubbleReactions>' : ''}
  ${bottomStart ? '<BubbleReactions align="start">' + reaction + '</BubbleReactions>' : ''}
  ${topEnd ? '<BubbleReactions side="top">' + reaction + '</BubbleReactions>' : ''}
  ${topStart ? '<BubbleReactions side="top" align="start">' + reaction + '</BubbleReactions>' : ''}
</Bubble>`,
  imports: ['import { Bubble, BubbleContent, BubbleReactions } from "@/components/ui/bubble"'],
  id: 'bubble',
  metadata: { nestable: true },
}
