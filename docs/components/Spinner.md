# Spinner

Work in progress with no known length. Based on shadcn/ui Spinner.

## Behaviour
Has `role="status"` and the name "Loading". Pass `aria-label` to say what is loading, or `aria-hidden` when text beside it already says so.

## Do
- Put words beside it for waits over a few seconds

## Don't
- Don't use when progress is known (use Progress)
- Don't add it inside a Button that has `loading`
