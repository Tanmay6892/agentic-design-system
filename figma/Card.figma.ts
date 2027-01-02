// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=29-82
// source=src/components/ui/card.tsx
// component=Card
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { "default": "default", "sm": "sm" })
const title = instance.getString('Title')
const description = instance.getString('Description')
const content = instance.getString('Content')
const showDescription = instance.getBoolean('Show description')
const action = instance.getBoolean('Show action')
const showContent = instance.getBoolean('Show content')
const footer = instance.getEnum('Footer', { true: true, false: false })

export default {
  example: figma.code`<Card size="${size}">
  <CardHeader>
    <CardTitle>${title}</CardTitle>
    ${showDescription ? '<CardDescription>' + description + '</CardDescription>' : ''}
    ${action ? '<CardAction><Button variant="ghost" size="sm">Action</Button></CardAction>' : ''}
  </CardHeader>
  ${showContent ? '<CardContent>' + content + '</CardContent>' : ''}
  ${footer ? '<CardFooter><Button>Confirm</Button><Button variant="outline">Cancel</Button></CardFooter>' : ''}
</Card>`,
  imports: ['import { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter } from "@/components/ui/card"', 'import { Button } from "@/components/ui/button"'],
  id: 'card',
  metadata: { nestable: true },
}
