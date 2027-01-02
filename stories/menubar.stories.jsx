import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '../src/components/ui/menubar';

export default { title: 'Components/Menubar', component: Menubar };

export const Editor = () => (
  <div style={{ minHeight: 220 }}>
    <Menubar aria-label="Report">
      <MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New report<MenubarShortcut>Ctrl N</MenubarShortcut></MenubarItem><MenubarItem disabled>Export</MenubarItem><MenubarSeparator /><MenubarItem variant="destructive">Delete report</MenubarItem></MenubarContent></MenubarMenu>
      <MenubarMenu><MenubarTrigger>View</MenubarTrigger><MenubarContent><MenubarCheckboxItem checked>Show agent notes</MenubarCheckboxItem></MenubarContent></MenubarMenu>
    </Menubar>
  </div>
);
