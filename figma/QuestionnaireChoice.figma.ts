// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-990
// source=src/components/ui/questionnaire.tsx
// component=QuestionnaireChoice
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { "single": "single", "multiple": "multiple" })
const label = instance.getString('Label ' + type)
const showDescription = instance.getBoolean('Show description')
const description = instance.getString('Description')
const state = instance.getEnum('State', { "default": "", "checked": "", "invalid": "", "disabled": " disabled" })

export default {
  example: figma.code`<QuestionnaireChoice value="${label}"${state}>
  ${label}
  ${showDescription ? '<QuestionnaireChoiceDescription>' + description + '</QuestionnaireChoiceDescription>' : ''}
</QuestionnaireChoice>`,
  imports: ['import { QuestionnaireChoice, QuestionnaireChoiceDescription } from "@/components/ui/questionnaire"'],
  id: 'questionnaire-choice',
  metadata: { nestable: true },
}
