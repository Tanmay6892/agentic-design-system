// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=39-669
// source=src/components/ui/pagination.tsx
// component=PaginationLink
import figma from 'figma'
const instance = figma.selectedInstance

const page = instance.getString('Page')
const current = instance.getEnum('Current', { "false": "", "true": " isActive" })
const state = instance.getEnum('State', { "default": "", "hover": "", "focus": "", "disabled": " disabled" })

export default {
  example: figma.code`<PaginationLink href="#"${current}${state}>${page}</PaginationLink>`,
  imports: ['import { PaginationLink } from "@/components/ui/pagination"'],
  id: 'pagination-link',
  metadata: { nestable: true },
}
