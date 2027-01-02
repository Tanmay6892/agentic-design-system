import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoiceDescription, QuestionnaireChoices, QuestionnaireDescription, QuestionnaireError, QuestionnaireInput, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSkip, QuestionnaireSubmit, QuestionnaireTitle } from '../src/components/ui/questionnaire';

export default { title: 'Components/Questionnaire', component: Questionnaire };

const items = [
  { name: 'scope', required: true, choices: [{ value: 'march' }, { value: 'quarter' }] },
  { name: 'also', choices: [{ value: 'email' }, { value: 'flag' }] },
];

export const BeforeRunning = () => (
  <Questionnaire items={items} shortcuts="numbers" onSubmit={(event) => event.preventDefault()}>
    <QuestionnaireProgress />
    <QuestionnaireItem name="scope" required>
      <QuestionnaireTitle>Which invoices should I match?</QuestionnaireTitle>
      <QuestionnaireDescription>Choose one, or describe another range.</QuestionnaireDescription>
      <QuestionnaireChoices>
        <QuestionnaireChoice value="march">March only<QuestionnaireChoiceDescription>240 invoices</QuestionnaireChoiceDescription></QuestionnaireChoice>
        <QuestionnaireChoice value="quarter">The whole quarter</QuestionnaireChoice>
        <QuestionnaireInput aria-label="Another range" placeholder="Another range" />
      </QuestionnaireChoices>
      <QuestionnaireError />
    </QuestionnaireItem>
    <QuestionnaireItem name="also" multiple>
      <QuestionnaireTitle>What else should happen?</QuestionnaireTitle>
      <QuestionnaireDescription>Skip to change nothing else.</QuestionnaireDescription>
      <QuestionnaireChoices>
        <QuestionnaireChoice value="email">Draft reminder emails</QuestionnaireChoice>
        <QuestionnaireChoice value="flag">Flag unmatched rows</QuestionnaireChoice>
      </QuestionnaireChoices>
      <QuestionnaireError />
    </QuestionnaireItem>
    <QuestionnaireActions>
      <QuestionnairePrevious />
      <QuestionnaireSkip />
      <QuestionnaireNext />
      <QuestionnaireSubmit>Start matching</QuestionnaireSubmit>
    </QuestionnaireActions>
  </Questionnaire>
);
