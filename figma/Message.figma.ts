// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=36-724
// source=src/components/ui/message.tsx
// component=Message
import figma from 'figma'
const instance = figma.selectedInstance

const align = instance.getEnum('Align', { "start": "start", "end": "end" })
const avatar = instance.getBoolean('Show avatar')
const header = instance.getBoolean('Show header')
const footer = instance.getBoolean('Show footer')
const headStart = instance.getString('Header start')
const headEnd = instance.getString('Header end')
const footStart = instance.getString('Footer start')
const footEnd = instance.getString('Footer end')

export default {
  example: figma.code`<Message align="${align}">
  ${avatar ? '<MessageAvatar><Avatar><AvatarFallback>AB</AvatarFallback></Avatar></MessageAvatar>' : ''}
  <MessageContent>
    ${header ? '<MessageHeader>' + headStart + ' ' + headEnd + '</MessageHeader>' : ''}
    <Bubble><BubbleContent>Message text</BubbleContent></Bubble>
    ${footer ? '<MessageFooter>' + footStart + ' ' + footEnd + '</MessageFooter>' : ''}
  </MessageContent>
</Message>`,
  imports: ['import { Message, MessageAvatar, MessageContent, MessageHeader, MessageFooter } from "@/components/ui/message"', 'import { Avatar, AvatarFallback } from "@/components/ui/avatar"', 'import { Bubble, BubbleContent } from "@/components/ui/bubble"'],
  id: 'message',
  metadata: { nestable: true },
}
