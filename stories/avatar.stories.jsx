import { Bot, Check } from 'lucide-react';
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '../src/components/ui/avatar';

export default { title: 'Components/Avatar', component: Avatar };

const picture = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="gray"/><circle cx="40" cy="32" r="14" fill="white"/><ellipse cx="40" cy="68" rx="26" ry="20" fill="white"/></svg>');

export const Sizes = () => (
  <div className="flex items-center gap-stack-gap">
    {['sm', 'default', 'lg'].map((size) => <Avatar key={size} size={size}><AvatarImage src={picture} alt={`Priya Nair, ${size}`} /><AvatarFallback>PN</AvatarFallback></Avatar>)}
  </div>
);
export const Fallbacks = () => (
  <div className="flex items-center gap-stack-gap">
    <Avatar><AvatarFallback><span aria-hidden="true">PN</span><span className="sr-only">Priya Nair</span></AvatarFallback></Avatar>
    <Avatar><AvatarFallback><Bot aria-hidden="true" /><span className="sr-only">Finance agent</span></AvatarFallback></Avatar>
    <Avatar size="lg"><AvatarFallback><span aria-hidden="true">AK</span><span className="sr-only">Arun Kumar</span></AvatarFallback><AvatarBadge><Check aria-hidden="true" /><span className="sr-only">Approved</span></AvatarBadge></Avatar>
  </div>
);
export const Group = () => (
  <AvatarGroup role="group" aria-label="Reviewers">
    {['Priya Nair', 'Arun Kumar', 'Sara Ali'].map((name) => <Avatar key={name}><AvatarFallback><span aria-hidden="true">{name.split(' ').map((w) => w[0]).join('')}</span><span className="sr-only">{name}</span></AvatarFallback></Avatar>)}
    <AvatarGroupCount><span aria-hidden="true">+4</span><span className="sr-only">and 4 more</span></AvatarGroupCount>
  </AvatarGroup>
);
