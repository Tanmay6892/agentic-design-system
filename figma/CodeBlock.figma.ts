// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=30-106
// source=src/components/ui/code-block.tsx
// component=CodeBlock
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', { "default": "default", "destructive": "destructive" })
const layout = instance.getEnum('Layout', { "header": "header", "plain": "plain", "command": "command" })
const title = instance.getString('Title')
const size = instance.getEnum('Layout', { "header": "", "plain": "", "command": " size=\"sm\"" })
const header = layout === 'header' ? '<CodeBlockHeader><CodeBlockTitle>' + title + '</CodeBlockTitle><CodeBlockActions><CodeBlockCopyButton value={code} /></CodeBlockActions></CodeBlockHeader>' : layout === 'command' ? '<CodeBlockActions><CodeBlockCopyButton value={code} /></CodeBlockActions>' : ''
const footer = instance.getBoolean('Show footer') ? '<CodeBlockFooter>' + instance.getString('Footer') + '</CodeBlockFooter>' : ''

export default {
  example: figma.code`<CodeBlock variant="${variant}"${size}>
  ${header}
  <CodeBlockContent aria-label="${title}">{code}</CodeBlockContent>
  ${footer}
</CodeBlock>`,
  imports: ['import { CodeBlock, CodeBlockContent, CodeBlockHeader, CodeBlockTitle, CodeBlockActions, CodeBlockCopyButton, CodeBlockFooter } from "@/components/ui/code-block"'],
  id: 'code-block',
  metadata: { nestable: true },
}
