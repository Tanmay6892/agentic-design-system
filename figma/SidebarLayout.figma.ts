// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=43-213
// source=src/components/ui/sidebar.tsx
// component=SidebarProvider
import figma from 'figma'
const instance = figma.selectedInstance

const open = instance.getEnum('State', { "expanded": "true", "collapsed": "false" })

export default {
  example: figma.code`<SidebarProvider defaultOpen={${open}}>
  <Sidebar collapsible="icon">
    <SidebarContent />
  </Sidebar>
  <SidebarInset>
    <SidebarTrigger />
    {children}
  </SidebarInset>
</SidebarProvider>`,
  imports: ['import { SidebarProvider, Sidebar, SidebarContent, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"'],
  id: 'sidebar-layout',
  metadata: { nestable: true },
}
