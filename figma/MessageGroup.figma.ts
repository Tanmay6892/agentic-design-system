// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=36-725
// source=src/components/ui/message.tsx
// component=MessageGroup
import figma from 'figma'

export default {
  example: figma.code`<MessageGroup>
  <Message><MessageContent><Bubble><BubbleContent>First message</BubbleContent></Bubble></MessageContent></Message>
  <Message><MessageContent><Bubble><BubbleContent>Second message</BubbleContent></Bubble></MessageContent></Message>
</MessageGroup>`,
  imports: ['import { MessageGroup, Message, MessageContent } from "@/components/ui/message"', 'import { Bubble, BubbleContent } from "@/components/ui/bubble"'],
  id: 'message-group',
  metadata: { nestable: true },
}
