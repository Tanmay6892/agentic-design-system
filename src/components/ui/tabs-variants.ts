// TabsList classes. Kept outside tabs.tsx so Server Components can call tabsListVariants().
import { cva } from 'class-variance-authority';

export const tabsListVariants = cva(
  // Tabs wrap instead of scrolling, so none is hidden at narrow widths or large text.
  'group/tabs-list flex flex-wrap items-center gap-inline-gap group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:items-stretch',
  {
    variants: {
      variant: {
        default: 'w-fit max-w-full rounded-(--tabs-radius) bg-muted p-(--tabs-list-padding)',
        line: 'border-border group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b-(length:--border-width-default) group-data-[orientation=vertical]/tabs:border-r-(length:--border-width-default)',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);
