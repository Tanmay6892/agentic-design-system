// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=26-433
// source=src/components/ui/avatar.tsx
// component=Avatar
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { "sm": "sm", "default": "default", "lg": "lg" })
const type = instance.getEnum('Type', { "image": "image", "initials": "initials", "icon": "icon" })
const initials = instance.getString('Initials')
const badge = instance.getBoolean('Status badge')

export default {
  example: figma.code`<Avatar size="${size}">
  ${type === 'image' ? '<AvatarImage src="/avatar.png" alt="Person name" />' : ''}
  <AvatarFallback>${type === 'icon' ? '<User />' : initials}</AvatarFallback>
  ${badge ? '<AvatarBadge />' : ''}
</Avatar>`,
  imports: ['import { Avatar, AvatarImage, AvatarFallback, AvatarBadge } from "@/components/ui/avatar"', 'import { User } from "lucide-react"'],
  id: 'avatar',
  metadata: { nestable: true },
}
