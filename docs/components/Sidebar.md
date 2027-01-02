# Sidebar

The main navigation of an app. Based on shadcn/ui Sidebar.

## Behaviour
Collapses off screen or to icons, and becomes a Sheet below 768px. Ctrl or Cmd with B toggles it, except while typing. The current page is marked with `isActive`. It does not write a cookie: store the state from `onOpenChange`.

## Do
- Give every row an icon if it can collapse to icons, and a `tooltip`
- Keep two levels at most

## Don't
- Don't put page actions in it
- Don't hide a pending approval inside a collapsed group
