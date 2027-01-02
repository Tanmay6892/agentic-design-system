# Command

A searchable list of commands. Based on shadcn/ui Command and built on cmdk.

## Behaviour
Type to filter, arrows move, Enter runs. Focus stays in the search field and the current result has a ring. `CommandDialog` opens it as a modal. Give `Command` a `label`. The app binds any global shortcut.

## Do
- Group results and name the groups
- Say what to try when nothing matches

## Don't
- Don't make it the only route to an action
- Don't run destructive actions without confirmation
