// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-141
// source=src/components/ui/sidebar.tsx
// component=Sidebar
import figma from 'figma'

export default {
  example: figma.code`<Sidebar collapsible="icon">
  <SidebarContent>
    <SidebarGroup>
      <SidebarGroupLabel>Section</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu><SidebarMenuItem><SidebarMenuButton>Destination</SidebarMenuButton></SidebarMenuItem></SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  </SidebarContent>
</Sidebar>`,
  imports: ['import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar"'],
  id: 'sidebar',
  metadata: { nestable: true },
}
