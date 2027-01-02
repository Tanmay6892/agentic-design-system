import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '../src/components/ui/navigation-menu';

export default { title: 'Components/NavigationMenu', component: NavigationMenu };

export const Links = () => (
  <div style={{ minHeight: 200 }}>
    <NavigationMenu aria-label="Product">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Agents</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="flex flex-col">
              <li><NavigationMenuLink href="#finance" className="w-full">Finance agent</NavigationMenuLink></li>
              <li><NavigationMenuLink href="#support" className="w-full">Support agent</NavigationMenuLink></li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem><NavigationMenuLink href="#docs" active>Docs</NavigationMenuLink></NavigationMenuItem>
        <NavigationMenuItem><NavigationMenuLink href="#pricing">Pricing</NavigationMenuLink></NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </div>
);
