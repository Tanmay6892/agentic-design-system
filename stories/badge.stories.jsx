import { Bot, Check, TriangleAlert } from 'lucide-react';
import { Badge } from '../src/components/ui/badge';

const row = 'flex flex-wrap items-center gap-stack-gap';
const variants = ['default', 'secondary', 'outline', 'ghost', 'link', 'destructive', 'success', 'warning', 'info', 'agent'];

export default { title: 'Components/Badge', component: Badge };

export const Variants = () => <div className={row}>{variants.map((v) => <Badge key={v} variant={v}>{v}</Badge>)}</div>;

export const RunStatus = () => (
  <div className={row}>
    <Badge variant="outline">Queued</Badge>
    <Badge variant="agent"><Bot aria-hidden="true" /> Running</Badge>
    <Badge variant="warning"><TriangleAlert aria-hidden="true" /> Waiting for approval</Badge>
    <Badge variant="success"><Check aria-hidden="true" /> Done</Badge>
    <Badge variant="destructive">Failed</Badge>
    <Badge variant="secondary">Stopped</Badge>
  </div>
);

export const AsLink = () => (
  <div className={row}>
    {['default', 'secondary', 'outline', 'destructive'].map((v) => <Badge key={v} variant={v} asChild><a href={`#${v}`}>{v} link</a></Badge>)}
  </div>
);

export const LongText = () => (
  <div style={{ maxWidth: '12rem' }}><Badge variant="warning">Waiting for approval from the finance team lead</Badge></div>
);
