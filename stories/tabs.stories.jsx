import { Tabs, TabsContent, TabsList, TabsTrigger } from '../src/components/ui/tabs';

export default { title: 'Components/Tabs', component: Tabs };

const Demo = ({ variant, orientation, label }) => (
  <Tabs defaultValue="plan" orientation={orientation}>
    <TabsList variant={variant} aria-label={label}>
      <TabsTrigger value="plan">Plan</TabsTrigger>
      <TabsTrigger value="activity">Activity</TabsTrigger>
      <TabsTrigger value="sources">Sources</TabsTrigger>
      <TabsTrigger value="cost" disabled>Cost</TabsTrigger>
    </TabsList>
    <TabsContent value="plan">Match 240 invoices, then ask before changing records.</TabsContent>
    <TabsContent value="activity">No activity yet.</TabsContent>
    <TabsContent value="sources">3 files read.</TabsContent>
  </Tabs>
);

export const Default = () => <Demo label="Run details" />;
export const Line = () => <Demo variant="line" label="Run details, line style" />;
export const Vertical = () => (
  <div className="flex flex-col gap-section-gap">
    <Demo orientation="vertical" label="Run details, vertical" />
    <Demo orientation="vertical" variant="line" label="Run details, vertical line style" />
  </div>
);
