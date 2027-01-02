import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from '../src/components/ui/bubble';

export default { title: 'Components/Bubble', component: Bubble };

export const Variants = () => (
  <BubbleGroup>
    {['default', 'secondary', 'muted', 'tinted', 'outline', 'ghost', 'destructive'].map((v) => (
      <Bubble key={v} variant={v}><BubbleContent>{v === 'destructive' ? 'Not sent. Check your connection.' : `${v} bubble`}</BubbleContent></Bubble>
    ))}
  </BubbleGroup>
);

export const Interactive = () => (
  <BubbleGroup>
    <Bubble variant="outline"><BubbleContent asChild><button type="button">Show the two unmatched invoices</button></BubbleContent></Bubble>
    <Bubble variant="muted" align="end">
      <BubbleContent>Looks right.</BubbleContent>
      <BubbleReactions><span role="img" aria-label="Thumbs up">👍</span></BubbleReactions>
    </Bubble>
  </BubbleGroup>
);
