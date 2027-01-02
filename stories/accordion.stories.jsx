import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../src/components/ui/accordion';

export default { title: 'Components/Accordion', component: Accordion };

const Items = () => (
  <>
    <AccordionItem value="match"><AccordionTrigger level={2}>How were invoices matched?</AccordionTrigger><AccordionContent>By amount, date and reference number against the March bank export.</AccordionContent></AccordionItem>
    <AccordionItem value="skip"><AccordionTrigger level={2}>What was skipped?</AccordionTrigger><AccordionContent>Draft invoices and anything already marked paid.</AccordionContent></AccordionItem>
    <AccordionItem value="off" disabled><AccordionTrigger level={2}>Audit trail (not ready)</AccordionTrigger><AccordionContent>Not ready.</AccordionContent></AccordionItem>
  </>
);

export const Single = () => <div className="max-w-(--size-measure)"><Accordion type="single" collapsible defaultValue="match"><Items /></Accordion></div>;
export const Multiple = () => <div className="max-w-(--size-measure)"><Accordion type="multiple" defaultValue={['match', 'skip']}><Items /></Accordion></div>;
