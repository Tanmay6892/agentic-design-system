// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=26-467
// source=src/components/ui/breadcrumb.tsx
// component=BreadcrumbItem
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "link": "link", "link-hover": "link-hover", "page": "page", "ellipsis": "ellipsis" })
const link = instance.getString('Link')
const page = instance.getString('Page')

export default {
  example: figma.code`<BreadcrumbItem>
  ${type === 'ellipsis' ? '<BreadcrumbEllipsis />' : type === 'page' ? '<BreadcrumbPage>' + page + '</BreadcrumbPage>' : '<BreadcrumbLink href="#">' + link + '</BreadcrumbLink>'}
</BreadcrumbItem>`,
  imports: ['import { BreadcrumbItem, BreadcrumbEllipsis, BreadcrumbPage, BreadcrumbLink } from "@/components/ui/breadcrumb"'],
  id: 'breadcrumb-item',
  metadata: { nestable: true },
}
