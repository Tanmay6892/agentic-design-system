// url=https://www.figma.com/design/UZyDC2dWjIbpaiUJ1xXydO/Agentic-design-system?node-id=41-1144
// source=src/components/ui/questionnaire.tsx
// component=Questionnaire
import figma from 'figma'

export default {
  example: figma.code`<Questionnaire items={items} shortcuts="numbers">
  <QuestionnaireProgress />
  <QuestionnaireItem name="first" required>
    <QuestionnaireTitle>Question</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="a">First choice</QuestionnaireChoice>
      <QuestionnaireInput aria-label="Your own answer" />
    </QuestionnaireChoices>
    <QuestionnaireError />
  </QuestionnaireItem>
  <QuestionnaireActions>
    <QuestionnairePrevious />
    <QuestionnaireSkip />
    <QuestionnaireNext />
    <QuestionnaireSubmit>Submit</QuestionnaireSubmit>
  </QuestionnaireActions>
</Questionnaire>`,
  imports: ['import { Questionnaire, QuestionnaireProgress, QuestionnaireItem, QuestionnaireTitle, QuestionnaireChoices, QuestionnaireChoice, QuestionnaireInput, QuestionnaireError, QuestionnaireActions, QuestionnairePrevious, QuestionnaireSkip, QuestionnaireNext, QuestionnaireSubmit } from "@/components/ui/questionnaire"'],
  id: 'questionnaire',
  metadata: { nestable: true },
}
