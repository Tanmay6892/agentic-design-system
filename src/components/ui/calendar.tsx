'use client';

// Adapted from shadcn/ui Calendar (MIT), built on react-day-picker. A month grid for picking dates or a range.
import * as React from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { DayPicker, getDefaultClassNames, type DayButton, type Locale } from 'react-day-picker';
import { cn } from '../../lib/cn';
import { Button } from './button';
import { buttonVariants } from './button-variants';

// selected days are fills, so high contrast mode needs them restated
const forced = 'forced-colors:forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]';

function Calendar({ className, classNames, showOutsideDays = true, captionLayout = 'label', buttonVariant = 'ghost', locale, formatters, components, labels, ...props }: React.ComponentProps<typeof DayPicker> & { buttonVariant?: React.ComponentProps<typeof Button>['variant'] }) {
  const defaults = getDefaultClassNames();
  const nav = cn(buttonVariants({ variant: buttonVariant, size: 'icon-sm' }), 'aria-disabled:opacity-disabled aria-disabled:cursor-not-allowed');

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      locale={locale}
      // "28" on screen has to be findable in the name, which the default "28th" is not
      labels={{
        labelDayButton: (date, modifiers) => `${modifiers.today ? 'Today, ' : ''}${date.toLocaleDateString(locale?.code, { dateStyle: 'full' })}${modifiers.selected ? ', selected' : ''}`,
        ...labels,
      }}
      className={cn('group/calendar w-fit max-w-full rounded-(--calendar-radius) bg-background p-(--calendar-padding) text-foreground in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent', className)}
      formatters={{ formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: 'short' }), ...formatters }}
      classNames={{
        root: cn('w-fit', defaults.root),
        months: cn('relative flex flex-col gap-(--calendar-gap) md:flex-row', defaults.months),
        // seven days wide, shrinking with the screen when text is enlarged
        month: cn('flex max-w-full flex-col gap-(--calendar-gap)', props.showWeekNumber ? 'w-[calc(8*var(--calendar-cell-size))]' : 'w-[calc(7*var(--calendar-cell-size))]', defaults.month),
        nav: cn('absolute inset-x-0 top-0 flex items-center justify-between', defaults.nav),
        button_previous: cn(nav, defaults.button_previous),
        button_next: cn(nav, defaults.button_next),
        month_caption: cn('flex min-h-(--size-control-sm) items-center justify-center px-(--size-control-sm) text-center', defaults.month_caption),
        caption_label: cn('type-label flex items-center gap-inline-gap select-none [&>svg]:size-(--size-icon) [&>svg]:text-muted-foreground', defaults.caption_label),
        dropdowns: cn('flex min-h-(--size-control-sm) flex-wrap items-center justify-center gap-inline-gap type-label', defaults.dropdowns),
        // the real select is invisible on top of its label, so the wrapper shows focus
        dropdown_root: cn('relative flex min-h-(--size-target-min) items-center rounded-(--calendar-cell-radius) border-(length:--border-width-default) border-input px-inline-gap has-[select:focus-visible]:outline-(length:--border-width-focus) has-[select:focus-visible]:outline-offset-(--border-width-focus-offset) has-[select:focus-visible]:outline-ring has-[select:focus-visible]:outline-solid', defaults.dropdown_root),
        dropdown: cn('absolute inset-[calc(-1*var(--border-width-default))] cursor-pointer bg-popover opacity-0', defaults.dropdown),
        month_grid: cn('w-full border-collapse', defaults.month_grid),
        weekdays: cn('flex', defaults.weekdays),
        weekday: cn('type-caption min-w-0 flex-1 text-center text-muted-foreground select-none', defaults.weekday),
        week: cn('mt-inline-gap flex w-full', defaults.week),
        week_number_header: cn('min-w-0 flex-1 select-none', defaults.week_number_header),
        week_number: cn('type-caption min-w-0 flex-1 font-normal text-muted-foreground select-none', defaults.week_number),
        day: cn('group/day relative aspect-square min-w-0 flex-1 p-0 text-center select-none', defaults.day),
        range_start: cn('rounded-l-(--calendar-cell-radius) bg-muted', defaults.range_start),
        range_middle: cn('bg-muted', defaults.range_middle),
        range_end: cn('rounded-r-(--calendar-cell-radius) bg-muted', defaults.range_end),
        // underlined and bold, so today is not told apart by fill alone
        today: cn('[&>button]:underline [&>button]:underline-offset-4 [&>button]:font-semibold', defaults.today),
        outside: cn('[&>button:not([data-selected-single=true])]:text-muted-foreground', defaults.outside),
        disabled: cn('opacity-disabled [&>button]:line-through', defaults.disabled),
        hidden: cn('invisible', defaults.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...root }) => <div data-slot="calendar" ref={rootRef} className={cn(className)} {...root} />,
        Chevron: ({ className, orientation, ...icon }) => {
          const Icon = orientation === 'left' ? ChevronLeft : orientation === 'right' ? ChevronRight : ChevronDown;
          return <Icon aria-hidden="true" className={cn('size-icon rtl:rotate-180', orientation === 'down' && 'rtl:rotate-0', className)} {...icon} />;
        },
        DayButton: (day) => <CalendarDayButton locale={locale} {...day} />,
        WeekNumber: ({ children, ...cell }) => (
          // a row header, which is what its scope attribute claims
          <th {...cell}>
            <div className="flex aspect-square w-full items-center justify-center">{children}</div>
          </th>
        ),
        ...components,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({ className, day, modifiers, locale, ...props }: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);
  const single = modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle;
  const edge = modifiers.range_start || modifiers.range_end;

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={single}
      data-range-edge={edge}
      data-range-middle={modifiers.range_middle}
      className={cn(
        'aspect-square size-full min-h-0 min-w-0 rounded-(--calendar-cell-radius) p-0 type-body-dense',
        (single || edge) && cn('bg-primary text-primary-foreground hover:bg-primary-hover hover:text-primary-foreground', forced),
        modifiers.range_middle && 'rounded-none forced-colors:border-[Highlight]',
        className,
      )}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton };
