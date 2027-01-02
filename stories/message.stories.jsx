import { Bot, User } from 'lucide-react';
import { Bubble, BubbleContent } from '../src/components/ui/bubble';
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from '../src/components/ui/message';

export default { title: 'Components/Message', component: Message };

export const Conversation = () => (
  <MessageGroup>
    <Message align="end">
      <MessageAvatar><User aria-hidden="true" /></MessageAvatar>
      <MessageContent>
        <MessageHeader>You</MessageHeader>
        <Bubble align="end"><BubbleContent>Match March invoices with the bank export.</BubbleContent></Bubble>
      </MessageContent>
    </Message>
    <Message>
      <MessageAvatar><Bot aria-hidden="true" /></MessageAvatar>
      <MessageContent>
        <MessageHeader>Finance agent</MessageHeader>
        <Bubble variant="tinted"><BubbleContent>238 of 240 match. Two need your decision.</BubbleContent></Bubble>
        <MessageFooter>Just now</MessageFooter>
      </MessageContent>
    </Message>
  </MessageGroup>
);
