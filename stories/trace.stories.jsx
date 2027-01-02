import { ArrowUpRight, Circle, FileText, LoaderCircle, Search, SquarePen, TriangleAlert } from 'lucide-react';
import { Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceDescription, TraceIcon, TraceLine, TraceTitle } from '../src/components/ui/trace';

export default { title: 'Components/Trace', component: Trace };

const Line = ({ icon: Icon, title, note, status, spin }) => (
  <TraceLine status={status}>
    <TraceIcon><Icon className={spin ? 'animate-spin motion-reduce:animate-none' : undefined} /></TraceIcon>
    <TraceTitle>{title}</TraceTitle>
    {note && <TraceDescription>{note}</TraceDescription>}
  </TraceLine>
);

export const Statuses = () => (
  <Trace>
    <Line icon={Search} title="Searched the finance folder" note="2s" />
    <Line icon={LoaderCircle} spin status="running" title="Matching invoices" note="120 of 240" />
    <Line icon={TriangleAlert} status="error" title="Failed to open March.xlsx" />
    <Line icon={Circle} status="pending" title="Update payment status" />
  </Trace>
);

export const Expandable = () => (
  <Trace>
    <TraceCollapsible defaultOpen>
      <TraceCollapsibleTrigger><Line icon={SquarePen} title="Edited 2 records" /></TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>
          <Line icon={FileText} title="Invoice 1042 marked paid" />
          <Line icon={FileText} title="Invoice 1043 marked paid" />
        </Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
    <TraceCollapsible>
      <TraceCollapsibleTrigger><Line icon={TriangleAlert} status="error" title="Failed to export the report" /></TraceCollapsibleTrigger>
      <TraceCollapsibleContent>The connection timed out. Nothing was written.</TraceCollapsibleContent>
    </TraceCollapsible>
  </Trace>
);

export const Sources = () => (
  <Trace>
    <TraceCollapsible defaultOpen>
      <TraceCollapsibleTrigger><Line icon={Search} title="Used 2 sources" /></TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>
          {[['Payment terms policy', 'https://example.com/terms'], ['March ledger', 'https://example.com/ledger']].map(([title, href]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              <TraceLine>
                <TraceTitle>{title}<span className="sr-only"> (opens in a new tab)</span></TraceTitle>
                <TraceIcon><ArrowUpRight /></TraceIcon>
              </TraceLine>
            </a>
          ))}
        </Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  </Trace>
);
