// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=39-607
// source=src/components/ui/navigation-menu.tsx
// component=NavigationMenuItem
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "trigger": "trigger", "link": "link", "active": "active" })
const label = instance.getString('Label ' + type)
const snippet = type === 'trigger' ? '<NavigationMenuTrigger>' + label + '</NavigationMenuTrigger>' : '<NavigationMenuLink href="#"' + (type === 'active' ? ' active' : '') + '>' + label + '</NavigationMenuLink>'

export default {
  example: figma.code`<NavigationMenuItem>
  ${snippet}
</NavigationMenuItem>`,
  imports: ['import { NavigationMenuItem, NavigationMenuTrigger, NavigationMenuLink } from "@/components/ui/navigation-menu"'],
  id: 'navigation-menu-item',
  metadata: { nestable: true },
}
