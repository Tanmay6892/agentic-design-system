# Item

One row of media, text and actions. Based on shadcn/ui Item.

## Behaviour
`ItemGroup` is a list and each `Item` in it a list item. With `asChild` the row is a link. Text wraps and is never cut off.

## Do
- Use for runs, sources, files and people
- Keep one main action per row

## Don't
- Don't nest buttons inside a row that is a link
- Don't use for data that needs columns (use Table)
