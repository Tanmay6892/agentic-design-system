# Using this system

Foundations for products where people supervise AI agents.

## Principles
- **Visible agency.** `agent` marks what the machine wrote or is doing, never decoration and never the only signal.
- **Consequence before action.** `warning` asks for review; `destructive` marks what cannot be undone.
- **Calm surfaces.** Neutrals carry the interface, so status colour means something.

## Choosing a component
| Need | Use |
| --- | --- |
| Do something | Button |
| One line of text, several lines | Input, Textarea |
| One of a list | Select |
| One of a few, all visible | RadioGroup |
| Yes or no on submit, setting applied at once | Checkbox, Switch |
| Label a state | Badge |
| State of an agent run | RunStatus |
| How much is done | Progress |
| Steps, tool calls, sources | Trace |
| Message about the page or a task | Alert |
| Views of one object | Tabs |
| Hold an action for a person | ApprovalGate |
| Block the page for a short task | Dialog |
| Group one object | Card |
| A conversation | MessageScroller, Message, Bubble |
| A note between turns | Marker |
| A file and its upload state | Attachment |
| Code, commands, diffs | CodeBlock |
| An agent asks before acting | Questionnaire |
| Nothing to show yet | Empty |
| Confirm something destructive | AlertDialog |
| Short hint on a control | Tooltip |
| A few related controls or details beside a trigger | Popover |
| Several actions behind one button | DropdownMenu |
| Detail beside the page, without leaving it | Sheet |
| Finding and running a command by typing | Command |
| A passing note about something that happened | Sonner |
| Comparing records across columns | Table |
| Holding the shape of loading content | Skeleton |
| A wait with no known length | Spinner |
| Showing who or what is acting | Avatar |
| Sections opened in place | Accordion |
| A line between groups | Separator |
| Showing a keyboard shortcut | Kbd |
| A row of media, text and actions | Item |
| A field with icons, units or buttons inside | InputGroup |
| Related actions joined together | ButtonGroup |
| A button that stays pressed | Toggle |
| A short set of view or filter choices | ToggleGroup |
| A value or range picked by feel | Slider |
| Where a page sits | Breadcrumb |
| Pages of records | Pagination |
| An app's main navigation | Sidebar |
| Top level links with panels | NavigationMenu |
| Persistent menus in an editor | Menubar |
| Right click or long press shortcuts | ContextMenu |
| A hover preview of a link | HoverCard |
| A bounded scrolling region | ScrollArea |
| Media that keeps its shape | AspectRatio |
| The system's own picker | NativeSelect |
| A one-time code | InputOTP |
| A swipeable panel on touch screens | Drawer |
| Picking a date or range | Calendar |
| Choosing from a long list by typing | Combobox |

## Content
Say what the agent will do, what it affects and whether it can be undone. For example: "Delete 12 draft records. This can't be undone."

## Theming
Add `.dark` on the root for dark mode and `data-shape="sharp"` for square corners. Use semantic or component tokens, never raw values.
