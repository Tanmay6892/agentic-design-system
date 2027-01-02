import { HoverCard, HoverCardContent, HoverCardTrigger } from '../src/components/ui/hover-card';

export default { title: 'Components/HoverCard', component: HoverCard };

export const Preview = () => (
  <div style={{ minHeight: 180 }} className="type-body-dense">
    <HoverCard openDelay={100}><HoverCardTrigger href="#agent" className="underline">Finance agent</HoverCardTrigger><HoverCardContent align="start"><p className="type-label">Finance agent</p><p className="text-muted-foreground">Matches invoices to bank lines. Cannot send money.</p></HoverCardContent></HoverCard>
  </div>
);
export const Open = () => (
  <div style={{ minHeight: 180 }} className="type-body-dense">
    <HoverCard open><HoverCardTrigger href="#agent" className="underline">Finance agent</HoverCardTrigger><HoverCardContent align="start"><p className="type-label">Finance agent</p><p className="text-muted-foreground">Matches invoices to bank lines. Cannot send money.</p></HoverCardContent></HoverCard>
  </div>
);
