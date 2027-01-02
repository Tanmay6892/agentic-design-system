import { Bubble, BubbleContent } from '../src/components/ui/bubble';
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from '../src/components/ui/message-scroller';

export default { title: 'Components/MessageScroller', component: MessageScroller };

const turns = Array.from({ length: 16 }, (_, i) => `Batch ${i + 1} of 16 checked against the bank export.`);

export const LongThread = () => (
  <div className="h-(--size-listbox-max)">
    <MessageScrollerProvider autoScroll>
      <MessageScroller>
        <MessageScrollerViewport aria-label="Conversation">
          <MessageScrollerContent>
            {turns.map((t, i) => (
              <MessageScrollerItem key={t} messageId={String(i)}>
                <Bubble variant="tinted"><BubbleContent>{t}</BubbleContent></Bubble>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  </div>
);
