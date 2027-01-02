# Code Block

Code, commands and diffs an agent produced or is about to run. Based on shadcn/ui CodeBlock.

## Parts
`CodeBlock` (`variant`, `size`), `CodeBlockHeader`, `CodeBlockTitle`, `CodeBlockActions`, `CodeBlockCopyButton`, `CodeBlockContent` (`wrap`, `lineNumbers`, `startLine`), `CodeBlockLine` (`highlighted`, `added`, `removed`), `CodeBlockFooter`.

## Rules
- No syntax colouring is built in.
- Give `CodeBlockContent` an `aria-label` that says what the code is.

## Accessibility
The code area takes focus for keyboard scrolling. Copying is announced, including failure.

## Differs from shadcn
Copy stays visible, reports failure, and the lines do not fade at the edges.

## Tokens
`--code-block-radius`, `--code-block-padding-x`, `--code-block-padding-y`, `--code-block-gutter`.
