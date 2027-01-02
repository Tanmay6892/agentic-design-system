'use client';

// Adapted from shadcn/ui Sidebar (MIT). The app's main navigation. Collapses on wide screens, becomes a Sheet on narrow ones.
import * as React from 'react';
import { PanelLeft } from 'lucide-react';
import { Slot } from 'radix-ui';
import { cn } from '../../lib/cn';
import { Button } from './button';
import { Input } from './input';
import { Separator } from './separator';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from './sheet';
import { Skeleton } from './skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';

type SidebarContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
  id: string;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) throw new Error('useSidebar must be used within a SidebarProvider.');
  return context;
}

const query = '(max-width: 767px)';
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};
const useIsMobile = () => React.useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);

// To remember the state between visits, store it in onOpenChange and pass it back as defaultOpen.
function SidebarProvider({ defaultOpen = true, open: openProp, onOpenChange, shortcut = 'b', className, children, ...props }: React.ComponentProps<'div'> & { defaultOpen?: boolean; open?: boolean; onOpenChange?: (open: boolean) => void; /** Used with Ctrl or Cmd. Pass null to turn it off. */ shortcut?: string | null }) {
  const isMobile = useIsMobile();
  const id = React.useId();
  const [openMobile, setOpenMobile] = React.useState(false);
  const [own, setOwn] = React.useState(defaultOpen);
  const open = openProp ?? own;
  const setOpen = React.useCallback(
    (next: boolean) => {
      setOwn(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );
  const toggleSidebar = React.useCallback(() => (isMobile ? setOpenMobile((v) => !v) : setOpen(!open)), [isMobile, open, setOpen]);

  React.useEffect(() => {
    if (!shortcut) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      // leave the key alone while someone is typing (Ctrl+B is bold there)
      if (target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (event.key.toLowerCase() === shortcut && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shortcut, toggleSidebar]);

  return (
    <SidebarContext.Provider value={{ open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar, id }}>
      <TooltipProvider>
        <div data-slot="sidebar-wrapper" className={cn('flex min-h-svh w-full', className)} {...props}>
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
}

const surface = 'bg-sidebar text-sidebar-foreground';

function Sidebar({ side = 'left', collapsible = 'offcanvas', label = 'Main', className, children, ...props }: React.ComponentProps<'div'> & { side?: 'left' | 'right'; collapsible?: 'offcanvas' | 'icon' | 'none'; /** Names the navigation for assistive tech. */ label?: string }) {
  const { isMobile, open, openMobile, setOpenMobile, id } = useSidebar();
  const collapsed = !open && collapsible !== 'none';
  // the sheet has no Trigger of its own, so remember what opened it and give focus back
  const opener = React.useRef<HTMLElement | null>(null);

  if (isMobile && collapsible !== 'none') {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          onOpenAutoFocus={() => {
            opener.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(event: Event) => {
            event.preventDefault();
            opener.current?.focus();
          }}
          id={id} side={side} data-slot="sidebar" data-mobile="true" className={cn(surface, 'gap-0 p-0 w-[min(var(--sidebar-width),calc(100%-var(--size-control-lg)))]')}>
          <SheetTitle className="sr-only">{label} navigation</SheetTitle>
          <SheetDescription className="sr-only">Choose where to go.</SheetDescription>
          <nav aria-label={label} className="flex min-h-0 flex-1 flex-col pt-(--size-control-lg)">
            {children}
          </nav>
        </SheetContent>
      </Sheet>
    );
  }

  const gone = collapsed && collapsible === 'offcanvas';
  return (
    <div
      id={id}
      data-slot="sidebar"
      data-state={collapsed ? 'collapsed' : 'expanded'}
      data-collapsible={collapsed ? collapsible : ''}
      data-side={side}
      // off screen means out of the tab order too
      inert={gone}
      className={cn(
        'group/sidebar sticky top-0 h-svh shrink-0 flex-col overflow-hidden transition-reveal motion-reduce:transition-none',
        // only a sidebar that has a sheet to fall back on may hide on small screens
        collapsible === 'none' ? 'flex' : 'hidden md:flex',
        surface,
        side === 'left' ? 'border-r-(length:--border-width-default) border-sidebar-border' : 'order-last border-l-(length:--border-width-default) border-sidebar-border',
        gone ? 'invisible w-0 border-0' : collapsed ? 'w-(--sidebar-width-icon)' : 'w-(--sidebar-width)',
        className,
      )}
      {...props}
    >
      <nav aria-label={label} className="flex min-h-0 flex-1 flex-col">
        {children}
      </nav>
    </div>
  );
}

function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { toggleSidebar, open, openMobile, isMobile, id } = useSidebar();
  const expanded = isMobile ? openMobile : open;
  return (
    <Button
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle sidebar"
      aria-expanded={expanded}
      aria-controls={expanded || !isMobile ? id : undefined}
      className={cn(className)}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      <PanelLeft aria-hidden="true" />
    </Button>
  );
}

// The page beside the sidebar.
function SidebarInset({ className, ...props }: React.ComponentProps<'main'>) {
  return <main data-slot="sidebar-inset" className={cn('flex min-w-0 flex-1 flex-col bg-background', className)} {...props} />;
}

function SidebarInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return <Input data-slot="sidebar-input" className={cn('group-data-[collapsible=icon]/sidebar:hidden', className)} {...props} />;
}

function SidebarHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sidebar-header" className={cn('flex flex-col gap-inline-gap p-(--sidebar-padding)', className)} {...props} />;
}

function SidebarFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sidebar-footer" className={cn('flex flex-col gap-inline-gap p-(--sidebar-padding)', className)} {...props} />;
}

function SidebarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return <Separator data-slot="sidebar-separator" className={cn('bg-sidebar-border', className)} {...props} />;
}

function SidebarContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sidebar-content" className={cn('flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto', className)} {...props} />;
}

function SidebarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sidebar-group" className={cn('relative flex w-full min-w-0 flex-col p-(--sidebar-padding)', className)} {...props} />;
}

function SidebarGroupLabel({ className, asChild = false, ...props }: React.ComponentProps<'div'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'div';
  return <Comp data-slot="sidebar-group-label" className={cn('flex min-h-(--sidebar-item-height) shrink-0 items-center px-inline-gap type-caption text-muted-foreground group-data-[collapsible=icon]/sidebar:hidden', className)} {...props} />;
}

const action = 'absolute flex size-(--size-target-min) items-center justify-center rounded-(--sidebar-radius) hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group-data-[collapsible=icon]/sidebar:hidden [&>svg]:size-(--size-icon)';

function SidebarGroupAction({ className, asChild = false, ...props }: React.ComponentProps<'button'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button';
  return <Comp type={asChild ? undefined : 'button'} data-slot="sidebar-group-action" className={cn(action, 'top-inline-gap right-inline-gap', className)} {...props} />;
}

function SidebarGroupContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sidebar-group-content" className={cn('w-full type-body-dense', className)} {...props} />;
}

function SidebarMenu({ className, ...props }: React.ComponentProps<'ul'>) {
  return <ul data-slot="sidebar-menu" className={cn('flex w-full min-w-0 flex-col', className)} {...props} />;
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<'li'>) {
  return <li data-slot="sidebar-menu-item" className={cn('group/menu-item relative', className)} {...props} />;
}

const row = [
  'flex w-full min-w-0 items-center gap-inline-gap rounded-(--sidebar-radius) px-inline-gap text-left type-body-dense transition-feedback',
  'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-disabled aria-disabled:pointer-events-none aria-disabled:opacity-disabled',
  // weight and a side bar mark the current page, not colour alone
  'data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[active=true]:shadow-[inset_var(--border-width-focus)_0_0_0_currentColor]',
  'forced-colors:data-[active=true]:forced-color-adjust-none forced-colors:data-[active=true]:bg-[Highlight] forced-colors:data-[active=true]:text-[HighlightText]',
  '[&>svg]:size-(--size-icon) [&>svg]:shrink-0',
];

function SidebarMenuButton({ asChild = false, isActive = false, size = 'default', tooltip, className, ...props }: React.ComponentProps<'button'> & { asChild?: boolean; isActive?: boolean; size?: 'default' | 'lg'; /** Shown when the sidebar is collapsed to icons. */ tooltip?: string }) {
  const Comp = asChild ? Slot.Root : 'button';
  const { open, isMobile } = useSidebar();
  const button = (
    <Comp
      type={asChild ? undefined : 'button'}
      data-slot="sidebar-menu-button"
      data-active={isActive}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        row,
        'py-inline-gap wrap-break-word group-has-data-[slot=sidebar-menu-action]/menu-item:pr-(--size-control-sm) group-has-data-[slot=sidebar-menu-badge]/menu-item:pr-(--size-control-lg)',
        size === 'lg' ? 'min-h-(--sidebar-item-height-lg)' : 'min-h-(--sidebar-item-height)',
        // icons only: the label stays for assistive tech
        'group-data-[collapsible=icon]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:px-0! group-data-[collapsible=icon]/sidebar:[&>span]:sr-only',
        className,
      )}
      {...props}
    />
  );
  if (!tooltip) return button;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" hidden={open || isMobile}>
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
}

function SidebarMenuAction({ className, asChild = false, ...props }: React.ComponentProps<'button'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button';
  return <Comp type={asChild ? undefined : 'button'} data-slot="sidebar-menu-action" className={cn(action, 'top-inline-gap right-inline-gap', className)} {...props} />;
}

function SidebarMenuBadge({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="sidebar-menu-badge" className={cn('pointer-events-none absolute top-1/2 right-inline-gap -translate-y-1/2 px-inline-gap type-caption tabular-nums group-data-[collapsible=icon]/sidebar:sr-only', className)} {...props} />;
}

function SidebarMenuSkeleton({ className, showIcon = false, ...props }: React.ComponentProps<'div'> & { showIcon?: boolean }) {
  return (
    <div data-slot="sidebar-menu-skeleton" className={cn('flex min-h-(--sidebar-item-height) items-center gap-inline-gap px-inline-gap', className)} {...props}>
      {showIcon && <Skeleton className="size-(--size-icon) shrink-0" />}
      <Skeleton className="h-(--size-icon) flex-1" />
    </div>
  );
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<'ul'>) {
  return <ul data-slot="sidebar-menu-sub" className={cn('ml-stack-gap flex min-w-0 flex-col border-l-(length:--border-width-default) border-sidebar-border pl-inline-gap group-data-[collapsible=icon]/sidebar:hidden', className)} {...props} />;
}

function SidebarMenuSubItem(props: React.ComponentProps<'li'>) {
  return <li data-slot="sidebar-menu-sub-item" {...props} />;
}

function SidebarMenuSubButton({ asChild = false, isActive = false, className, ...props }: React.ComponentProps<'a'> & { asChild?: boolean; isActive?: boolean }) {
  const Comp = asChild ? Slot.Root : 'a';
  return <Comp data-slot="sidebar-menu-sub-button" data-active={isActive} aria-current={isActive ? 'page' : undefined} className={cn(row, 'min-h-(--sidebar-item-height) py-inline-gap wrap-break-word', className)} {...props} />;
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
