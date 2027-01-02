// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-412
// source=src/components/ui/command.tsx
// component=CommandDialog
import figma from 'figma'

export default {
  example: figma.code`<CommandDialog open={open} onOpenChange={setOpen}>
  <CommandInput placeholder="Type a command" />
  <CommandList>
    <CommandGroup heading="Actions"><CommandItem>Action name</CommandItem></CommandGroup>
  </CommandList>
</CommandDialog>`,
  imports: ['import { CommandDialog, CommandInput, CommandList, CommandGroup, CommandItem } from "@/components/ui/command"'],
  id: 'command-dialog',
  metadata: { nestable: true },
}
