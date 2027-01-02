import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from '../src/components/ui/context-menu';

export default { title: 'Components/ContextMenu', component: ContextMenu };

export const OnARow = () => (
  <div style={{ minHeight: 220 }}>
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} className="block max-w-(--size-measure) rounded-control border-(length:--border-width-default) border-border p-surface-padding type-body-dense">INV-1041. Right click, long press or press Shift+F10.</ContextMenuTrigger>
      <ContextMenuContent><ContextMenuItem>Open invoice</ContextMenuItem><ContextMenuItem>Ask the agent why</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem variant="destructive">Remove from run</ContextMenuItem></ContextMenuContent>
    </ContextMenu>
  </div>
);
