// Radix hears Escape before the field does. While a Combobox list is open, Escape belongs to the list, not the panel around it.
export function keepForList(handler?: (event: KeyboardEvent) => void) {
  return (event: KeyboardEvent) => {
    if ((event.target as HTMLElement | null)?.matches?.('[data-combobox][aria-expanded="true"]')) event.preventDefault();
    handler?.(event);
  };
}
