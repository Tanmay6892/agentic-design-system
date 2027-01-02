// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=39-725
// source=src/components/ui/pagination.tsx
// component=Pagination
import figma from 'figma'
const instance = figma.selectedInstance

const disabled = instance.getEnum('Position', { "first": " disabled", "middle": "" })

export default {
  example: figma.code`<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#"${disabled} /></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
  imports: ['import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationLink, PaginationEllipsis, PaginationNext } from "@/components/ui/pagination"'],
  id: 'pagination',
  metadata: { nestable: true },
}
