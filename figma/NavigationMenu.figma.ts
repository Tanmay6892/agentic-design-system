// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=39-650
// source=src/components/ui/navigation-menu.tsx
// component=NavigationMenu
import figma from 'figma'
const instance = figma.selectedInstance

const open = instance.getEnum('Open', { "false": "", "true": " defaultValue=\"section\"" })

export default {
  example: figma.code`<NavigationMenu${open}>
  <NavigationMenuList>
    <NavigationMenuItem value="section">
      <NavigationMenuTrigger>Section</NavigationMenuTrigger>
      <NavigationMenuContent><NavigationMenuLink href="#">Destination</NavigationMenuLink></NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
  imports: ['import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu"'],
  id: 'navigation-menu',
  metadata: { nestable: true },
}
