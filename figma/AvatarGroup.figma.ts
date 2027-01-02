// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=26-434
// source=src/components/ui/avatar.tsx
// component=AvatarGroup
import figma from 'figma'
const instance = figma.selectedInstance

const count = instance.getString('Count')

export default {
  example: figma.code`<AvatarGroup>
  <Avatar><AvatarFallback>AB</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>CD</AvatarFallback></Avatar>
  <AvatarGroupCount>${count}</AvatarGroupCount>
</AvatarGroup>`,
  imports: ['import { AvatarGroup, Avatar, AvatarFallback, AvatarGroupCount } from "@/components/ui/avatar"'],
  id: 'avatargroup',
  metadata: { nestable: true },
}
