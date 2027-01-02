// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=39-608
// source=src/components/ui/navigation-menu.tsx
// component=NavigationMenuContent
import figma from 'figma'

export default {
  example: figma.code`<NavigationMenuContent>
  <NavigationMenuLink href="#">Destination</NavigationMenuLink>
</NavigationMenuContent>`,
  imports: ['import { NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu"'],
  id: 'navigation-menu-content',
  metadata: { nestable: true },
}
