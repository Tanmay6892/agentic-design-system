import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockFooter, CodeBlockHeader, CodeBlockLine, CodeBlockTitle } from '../src/components/ui/code-block';

export default { title: 'Components/CodeBlock', component: CodeBlock };

const code = `const open = invoices.filter((invoice) => invoice.status !== 'paid' && invoice.total > 0);\n\nawait match(open, bankExport);\n`;

export const WithHeader = () => (
  <CodeBlock>
    <CodeBlockHeader>
      <CodeBlockTitle>match-invoices.ts</CodeBlockTitle>
      <CodeBlockActions><CodeBlockCopyButton value={code} /></CodeBlockActions>
    </CodeBlockHeader>
    <CodeBlockContent aria-label="match-invoices.ts" lineNumbers>{code}</CodeBlockContent>
    <CodeBlockFooter>Not run yet</CodeBlockFooter>
  </CodeBlock>
);

export const Diff = () => (
  <CodeBlock>
    <CodeBlockContent aria-label="Proposed change">
      <CodeBlockLine>{'invoice 1042'}</CodeBlockLine>
      <CodeBlockLine variant="removed">{'  status: open'}</CodeBlockLine>
      <CodeBlockLine variant="added">{'  status: paid'}</CodeBlockLine>
      <CodeBlockLine variant="highlighted">{'  total: 4200'}</CodeBlockLine>
    </CodeBlockContent>
  </CodeBlock>
);

export const ActionsOnly = () => (
  <CodeBlock size="sm">
    <CodeBlockActions><CodeBlockCopyButton value="npm run tokens" /></CodeBlockActions>
    <CodeBlockContent aria-label="Command" wrap>npm run tokens</CodeBlockContent>
  </CodeBlock>
);
