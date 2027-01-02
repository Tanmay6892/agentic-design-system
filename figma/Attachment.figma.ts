// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=26-1141
// source=src/components/ui/attachment.tsx
// component=Attachment
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('State', { "done": "done", "hover": "done", "idle": "idle", "uploading": "uploading", "processing": "processing", "error": "error" })
const size = instance.getEnum('Size', { "default": "default", "sm": "sm", "xs": "xs" })
const orientation = instance.getEnum('Orientation', { "horizontal": "horizontal", "vertical": "vertical" })
const title = instance.getString(size === 'default' ? 'Title' : 'Title sm xs')
const description = instance.getString('Description')
const actions = instance.getBoolean('Actions')
let glyph
const glyphNode = instance.getInstanceSwap('Media icon')
if (glyphNode && glyphNode.type === 'INSTANCE') glyph = glyphNode.executeTemplate().example

export default {
  example: figma.code`<Attachment state="${state}" size="${size}" orientation="${orientation}">
  <AttachmentMedia>${glyph}</AttachmentMedia>
  <AttachmentContent>
    <AttachmentTitle>${title}</AttachmentTitle>
    <AttachmentDescription>${description}</AttachmentDescription>
  </AttachmentContent>
  ${actions ? '<AttachmentActions><AttachmentAction aria-label="Remove"><X /></AttachmentAction></AttachmentActions>' : ''}
</Attachment>`,
  imports: ['import { Attachment, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction } from "@/components/ui/attachment"', 'import { X } from "lucide-react"'],
  id: 'attachment',
  metadata: { nestable: true },
}
