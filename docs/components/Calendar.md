# Calendar

A month grid for picking a date or a range. Based on shadcn/ui Calendar, built on react-day-picker.

## Behaviour
Arrow keys move by day and week, Page Up and Page Down by month. Today is underlined and bold, unavailable days are struck through. Week numbers add an eighth column, which gets tight on a small phone with enlarged text. For a field, put it in a Popover behind a Button that shows the chosen date.

## Do
- Disable days that cannot be chosen and say why nearby
- Use `captionLayout="dropdown"` for dates years away

## Don't
- Don't use for a known date such as a birthday (use Input)
- Don't rely on the grid alone to show the choice; print the date too
