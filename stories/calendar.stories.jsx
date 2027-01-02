import { useState } from 'react';
import { Calendar } from '../src/components/ui/calendar';
import { Button } from '../src/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../src/components/ui/popover';

export default { title: 'Components/Calendar', component: Calendar };

const march = new Date(2027, 2, 1);
const card = 'border-(length:--border-width-default) border-border';

export const Single = () => {
  const [date, setDate] = useState(new Date(2027, 2, 12));
  return <Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={march} today={new Date(2027, 2, 9)} disabled={{ dayOfWeek: [0, 6] }} className={card} />;
};
export const Range = () => {
  const [range, setRange] = useState({ from: new Date(2027, 2, 8), to: new Date(2027, 2, 19) });
  return <Calendar mode="range" selected={range} onSelect={setRange} defaultMonth={march} className={card} />;
};
export const Dropdowns = () => <Calendar mode="single" captionLayout="dropdown" defaultMonth={march} startMonth={new Date(2025, 0)} endMonth={new Date(2030, 11)} showWeekNumber className={card} />;
export const InPopover = () => {
  const [date, setDate] = useState();
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild><Button variant="outline">{date ? `Run on ${date.toDateString()}` : 'Pick a run date'}</Button></PopoverTrigger>
      <PopoverContent className="w-auto p-0" aria-label="Pick a run date" align="start">
        <Calendar mode="single" selected={date} defaultMonth={march} autoFocus onSelect={(d) => { setDate(d); setOpen(false); }} />
      </PopoverContent>
    </Popover>
  );
};
