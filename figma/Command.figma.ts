// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=32-411
// source=src/components/ui/command.tsx
// component=Command
import figma from 'figma'
const instance = figma.selectedInstance

const content = instance.getEnum('Content', { "results": "results", "empty": "empty" })

export default {
  example: figma.code`<Command label="Commands">
  <CommandInput placeholder="Type a command" />
  <CommandList>
    ${content === 'empty' ? '<CommandEmpty>No results</CommandEmpty>' : '<CommandGroup heading="Actions"><CommandItem>Action name</CommandItem></CommandGroup>'}
  </CommandList>
</Command>`,
  imports: ['import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command"'],
  id: 'command',
  metadata: { nestable: true },
}
