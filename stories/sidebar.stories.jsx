import { Bot, FileText, Inbox, Settings } from 'lucide-react';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarTrigger } from '../src/components/ui/sidebar';

export default { title: 'Components/Sidebar', component: Sidebar, parameters: { ownMain: true, docs: { story: { inline: false, iframeHeight: 440 } } } };

const shell = (props, providerProps) => (
  <SidebarProvider {...providerProps}>
    <Sidebar {...props}>
      <SidebarHeader><span className="type-label px-inline-gap group-data-[collapsible=icon]/sidebar:sr-only">Finance</span></SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Work</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem><SidebarMenuButton isActive tooltip="Runs"><Bot aria-hidden="true" /><span>Agent runs</span></SidebarMenuButton>
                <SidebarMenuSub><SidebarMenuSubItem><SidebarMenuSubButton href="#march">March matching</SidebarMenuSubButton></SidebarMenuSubItem></SidebarMenuSub>
              </SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton tooltip="Approvals"><Inbox aria-hidden="true" /><span>Approvals</span></SidebarMenuButton><SidebarMenuBadge>2</SidebarMenuBadge></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton tooltip="Files"><FileText aria-hidden="true" /><span>Files</span></SidebarMenuButton></SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter><SidebarMenu><SidebarMenuItem><SidebarMenuButton tooltip="Settings"><Settings aria-hidden="true" /><span>Settings</span></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarFooter>
    </Sidebar>
    <SidebarInset>
      <div className="flex items-center gap-inline-gap p-surface-padding"><SidebarTrigger /><h2 className="type-surface-title">Agent runs</h2></div>
    </SidebarInset>
  </SidebarProvider>
);
export const Expanded = () => shell({});
export const CollapsedToIcons = () => shell({ collapsible: 'icon' }, { defaultOpen: false });
