// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=44-430
// source=src/components/ui/table.tsx
// component=Table
import figma from 'figma'
const instance = figma.selectedInstance

const caption = instance.getString('Caption')

export default {
  example: figma.code`<Table label="${caption}">
  <TableCaption>${caption}</TableCaption>
  <TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader>
  <TableBody><TableRow><TableCell>Value</TableCell></TableRow></TableBody>
</Table>`,
  imports: ['import { Table, TableCaption, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"'],
  id: 'table',
  metadata: { nestable: true },
}
