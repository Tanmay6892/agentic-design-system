import { ArrowRight, Trash2, X } from 'lucide-react';
import { Button } from '../src/components/ui/button';

const variants = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'];
const sizes = ['xs', 'sm', 'default', 'lg'];
const iconSizes = ['icon-xs', 'icon-sm', 'icon', 'icon-lg'];
const row = 'flex flex-wrap items-center gap-stack-gap';

export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: [...sizes, ...iconSizes] },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: { children: 'Run agent', variant: 'default', size: 'default', loading: false, disabled: false },
};

export const Playground = {};

export const Variants = () => (
  <div className={row}>
    {variants.map((v) => <Button key={v} variant={v}>{v}</Button>)}
  </div>
);

export const Sizes = () => (
  <>
    <div className={row}>{sizes.map((s) => <Button key={s} size={s}>Size {s}</Button>)}</div>
    <div className={row}>
      {iconSizes.map((s) => <Button key={s} size={s} variant="outline" aria-label={`Close (${s})`}><X aria-hidden="true" /></Button>)}
    </div>
  </>
);

export const States = () => (
  <>
    {variants.map((v) => (
      <div key={v} className={row}>
        <Button variant={v}>{v}</Button>
        <Button variant={v} disabled>disabled</Button>
        <Button variant={v} loading>loading</Button>
      </div>
    ))}
  </>
);

export const WithIcons = () => (
  <div className={row}>
    <Button>Continue <ArrowRight aria-hidden="true" /></Button>
    <Button variant="destructive"><Trash2 aria-hidden="true" /> Delete records</Button>
    <Button size="icon" variant="ghost" aria-label="Close"><X aria-hidden="true" /></Button>
    <Button size="icon" loading aria-label="Saving"><X aria-hidden="true" /></Button>
    <Button asChild variant="link"><a href="#docs">Link as button</a></Button>
  </div>
);

export const EdgeCases = () => (
  <>
    <div className={row}>
      <Button>Continue <ArrowRight aria-hidden="true" /></Button>
      <Button loading>Continue <ArrowRight aria-hidden="true" /></Button>
    </div>
    <div className={row}>
      <Button asChild disabled><a href="#approve">Disabled link</a></Button>
    </div>
    <div className={row}>
      <Button className="type-body">className replaces type style</Button>
      <Button className="h-control-lg">className replaces height</Button>
      <Button className="text-lg">className replaces size</Button>
    </div>
  </>
);
