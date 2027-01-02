# Toggle Group

One choice or several from a short set. Based on shadcn/ui ToggleGroup.

## Behaviour
One tab stop; arrows move. `type="single"` picks one, `type="multiple"` several. `joined` removes the gaps.

## Do
- Name the group with `aria-label`
- Use for view and filter switches

## Don't
- Don't use for more than five options (use Select)
- Don't use to switch page sections (use Tabs)
