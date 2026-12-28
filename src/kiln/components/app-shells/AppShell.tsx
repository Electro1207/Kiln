import { useMemo, useRef, useState, type ReactNode } from "react";
import { animate, motion, useMotionValue, useTransform, type AnimationPlaybackControls } from "motion/react";
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "../../cn";
import { useControllable } from "../../controllable";
import { fade, springFirm } from "../../motion";
import { Drawer } from "../overlays/Drawer";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

export type ShellNavItem = { id: string; label: string; icon: ReactNode; badge?: number };
export type ShellNavSection = { label?: string; items: ShellNavItem[] };

/** Text used by AppShell. Pass a partial via `labels` to translate or reword. */
export interface AppShellLabels {
  /** aria-label of the navigation landmark. */
  main: string;
  /** aria-label of the sidebar. */
  sidebar: string;
  /** aria-label of the phone menu button. */
  openMenu: string;
  /** aria-label of the collapse button. */
  collapseSidebar: string;
  /** aria-label of the expand button. */
  expandSidebar: string;
  /** Accessible name of the phone drawer. */
  menu: string;
}
export const appShellLabels: AppShellLabels = {
  main: "Main",
  sidebar: "Sidebar",
  openMenu: "Open menu",
  collapseSidebar: "Collapse sidebar",
  expandSidebar: "Expand sidebar",
  menu: "Menu",
};

/** Icons used by AppShell. Pass a partial via `icons` to replace any. */
export interface AppShellIcons {
  /** Opens the drawer on narrow widths. */
  menu: ReactNode;
  /** Collapses the sidebar. */
  collapse: ReactNode;
  /** Expands the sidebar. */
  expand: ReactNode;
}
export const appShellIcons: AppShellIcons = { menu: <Menu />, collapse: <PanelLeftClose />, expand: <PanelLeftOpen /> };

export type AppShellProps = {
  /** Mark and name, shown at the top of the sidebar. `collapsed` is true in the icon rail. */
  brand: (collapsed: boolean) => ReactNode;
  /** The links in the sidebar, in sections. */ nav: ShellNavSection[];
  /** Controlled active nav id. Leave out to let the shell keep its own. */
  value?: string;
  /** Where the uncontrolled shell starts. Default the first nav item. */
  defaultValue?: string;
  /** Called with the id of the nav item picked, controlled or not. */
  onNavigate?: (id: string) => void;
  /** The top bar's contents (search, actions, account). */
  topBar?: ReactNode;
  /** Pinned to the bottom of the sidebar (account, settings). */
  footer?: (collapsed: boolean) => ReactNode;
  children: ReactNode;
  /** Height of the shell. Use "100dvh" for a full page; a number for a framed preview. */
  height?: number | string;
  className?: string;
  /** Override any UI text. Merged over `appShellLabels`. */
  labels?: Partial<AppShellLabels>;
  /** Replace any built-in icon. Merged over `appShellIcons`. */
  icons?: Partial<AppShellIcons>;
  /** Accessibility features to add for this shell only (`reduceMotion` and `calm` make the sidebar collapse jump instead of slide; `largeTargets` and `strongFocus` apply to its buttons). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

const FULL = 240;
const RAIL = 64;

/**
 * Sidebar application shell: a tinted frame holds the sidebar and the top bar,
 * and the page sits on a sheet. Collapsing never animates a width, and the
 * right side never moves: the top bar's actions and the sheet's right edge stay
 * put. The layout commits at once, then the sheet's left edge (a rounded piece
 * drawn over a static body) and the page content slide together from where they
 * were, by transform only, so the content reflows exactly once. One motion
 * value drives it, and a second click mid-slide reverses from where it is.
 * Below 768px of its own width the sidebar moves into a drawer behind a menu
 * button.
 */
export function AppShell(kilnProps: AppShellProps) {
  const [{ brand, nav, value: valueProp, defaultValue, onNavigate, topBar, footer, children, height = 640, className, labels: labelsProp, icons, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel);
  const l = { ...appShellLabels, ...labelsProp };
  const ic = useMemo(() => ({ ...appShellIcons, ...icons }), [icons]);
  const [value, setValue] = useControllable<string | undefined>(valueProp, defaultValue ?? nav[0]?.items[0]?.id);
  const [collapsed, setCollapsed] = useState(false);
  const [labels, setLabels] = useState(true);
  /** Rail-width hit areas: only once the collapse has landed, so nothing visibly squeezes. */
  const [narrow, setNarrow] = useState(false);
  const [drawer, setDrawer] = useState(false);
  /** Where the sheet's left edge sits above the rail: 0 collapsed, FULL - RAIL expanded. */
  const edge = useMotionValue(FULL - RAIL);
  /** Where the layout has committed to: the content is laid out there and carries this offset back to the edge. */
  const target = useMotionValue(FULL - RAIL);
  const shift = useTransform([edge, target], ([e, t]: number[]) => e - t);
  const anim = useRef<AnimationPlaybackControls | null>(null);

  const slideTo = (to: number, onDone?: () => void) => {
    anim.current?.stop();
    target.set(to);
    if (a11y.reduceMotion || a11y.calm) {
      edge.set(to);
      onDone?.();
      return;
    }
    anim.current = animate(edge, to, { ...springFirm, onComplete: onDone });
  };
  const collapse = () => {
    setLabels(false);
    setCollapsed(true);
    slideTo(0, () => setNarrow(true));
  };
  const expand = () => {
    setNarrow(false);
    setLabels(true);
    setCollapsed(false);
    slideTo(FULL - RAIL);
  };

  const navList = (rail: boolean, onPick?: () => void) => (
    <nav aria-label={l.main} className="flex min-h-0 flex-1 flex-col gap-5 k-scroll overflow-y-auto">
      {nav.map((s, si) => (
        <div key={si} className="flex flex-col gap-0.5">
          {s.label && (
            <motion.span
              className="truncate px-3 pb-1 text-xs text-muted"
              initial={false}
              animate={{ opacity: rail ? 0 : 1 }}
              transition={fade}
              aria-hidden={rail || undefined}
            >
              {s.label}
            </motion.span>
          )}
          {s.items.map((it) => {
            const on = it.id === value;
            return (
              <button
                key={it.id}
                type="button"
                title={rail ? it.label : undefined}
                aria-label={rail ? it.label : undefined}
                aria-current={on ? "page" : undefined}
                onClick={() => {
                  setValue(it.id);
                  onNavigate?.(it.id);
                  onPick?.();
                }}
                className={cn(
                  "relative flex h-9 w-full items-center gap-3 rounded-control px-3 text-left text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent",
                  on ? "font-medium text-ink" : "text-muted hover:bg-raised hover:text-ink",
                )}
              >
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-control bg-active"
                  initial={false}
                  animate={{ opacity: on ? 1 : 0 }}
                  transition={fade}
                />
                <span className="relative z-[1] inline-flex shrink-0 [&>svg]:size-[18px]">
                  {it.icon}
                  {it.badge != null && (
                    <motion.span
                      aria-hidden
                      className="absolute -right-1 -top-0.5 size-2 rounded-full bg-accent ring-2 ring-ground"
                      initial={false}
                      animate={{ opacity: rail ? 1 : 0 }}
                      transition={fade}
                    />
                  )}
                </span>
                <motion.span
                  className="relative z-[1] flex min-w-0 flex-1 items-center gap-2"
                  initial={false}
                  animate={{ opacity: rail ? 0 : 1 }}
                  transition={rail ? { duration: 0.12 } : { ...fade, delay: 0.08 }}
                >
                  <span className="min-w-0 flex-1 truncate">{it.label}</span>
                  {it.badge != null && (
                    <span className="tabular rounded-full bg-raised px-1.5 text-[0.6875rem] font-medium leading-[18px] text-ink">{it.badge}</span>
                  )}
                </motion.span>
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );

  return (
    <div {...rootProps} className={cn("@container relative w-full overflow-hidden bg-ground", className)} style={{ ...rootProps.style, height }}>
      <div className="flex h-full">
        {/* Sidebar: always laid out at full width, sitting behind the sheet. */}
        <aside
          className="absolute inset-y-0 left-0 hidden flex-col gap-4 p-3 @3xl:flex"
          style={{ width: FULL }}
          aria-label={l.sidebar}
        >
          <div className="flex h-9 items-center gap-2">
            <div className="min-w-0 flex-1 overflow-hidden px-1">{brand(!labels)}</div>
          </div>
          <div className="flex min-h-0 flex-1 flex-col" style={{ width: narrow ? RAIL - 24 : undefined }}>
            {navList(!labels)}
          </div>
          {footer && <div className="shrink-0">{footer(!labels)}</div>}
        </aside>

        {/* The sheet's chrome: a static body anchored to the right edge, and a rounded left edge that slides over its square end. */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 top-14 z-[1] rounded-t-sheet border border-b-0 border-line bg-surface @3xl:bottom-2 @3xl:left-[calc(240px+var(--radius-sheet))] @3xl:right-2 @3xl:rounded-none @3xl:rounded-r-sheet @3xl:border-b @3xl:border-l-0"
        />
        <motion.div
          aria-hidden
          className="absolute bottom-2 left-16 top-14 z-[1] hidden rounded-l-sheet border-y border-l border-line bg-surface @3xl:block"
          style={{ x: edge, width: `calc(${FULL - RAIL}px + 2 * var(--radius-sheet))` }}
        />

        {/* Page: clipped to the sheet's right rounding, laid out at its final box and carried back to the edge. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[57px] z-[2] overflow-hidden rounded-t-[calc(var(--radius-sheet)-1px)] @3xl:bottom-[9px] @3xl:left-16 @3xl:right-[9px] @3xl:rounded-none @3xl:rounded-r-[calc(var(--radius-sheet)-1px)]">
          <motion.main
            className={cn("pointer-events-auto absolute inset-y-0 left-0 right-0 k-scroll overflow-y-auto border-x border-transparent @3xl:border-r-0", collapsed ? "@3xl:left-0" : "@3xl:left-44")}
            style={{ x: shift }}
          >
            {children}
          </motion.main>
        </div>

        {/* Top bar: the left cluster travels with the edge, the slot on the right never moves. */}
        <header className={cn("absolute inset-x-0 top-0 z-[3] flex h-14 items-center gap-2 px-3 @3xl:px-2", collapsed ? "@3xl:left-16" : "@3xl:left-60")}>
          <motion.div className="flex min-w-0 items-center gap-2" style={{ x: shift }}>
            <button
              type="button"
              aria-label={l.openMenu}
              onClick={() => setDrawer(true)}
              className="grid size-9 place-items-center rounded-control text-ink transition-colors duration-200 hover:bg-raised @3xl:hidden [&>span>svg]:size-5"
            >
              <span className="grid" aria-hidden>{ic.menu}</span>
            </button>
            <div className="min-w-0 @3xl:hidden">{brand(false)}</div>
            <button
              type="button"
              aria-label={labels ? l.collapseSidebar : l.expandSidebar}
              aria-expanded={labels}
              onClick={labels ? collapse : expand}
              className="hidden size-9 place-items-center rounded-control text-muted transition-colors duration-200 hover:bg-raised hover:text-ink @3xl:grid [&>*]:[grid-area:1/1]"
            >
              <span className="k-swap grid [&>svg]:size-[18px]" aria-hidden data-on={labels || undefined}>
                {ic.collapse}
              </span>
              <span className="k-swap grid [&>svg]:size-[18px]" aria-hidden data-on={!labels || undefined}>
                {ic.expand}
              </span>
            </button>
          </motion.div>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2">{topBar}</div>
        </header>
      </div>

      <Drawer open={drawer} onOpenChange={setDrawer} side="left" width={288} label={l.menu} title={brand(false)}>
        <div className="flex h-full flex-col gap-4">
          {navList(false, () => setDrawer(false))}
          {footer && <div className="shrink-0">{footer(false)}</div>}
        </div>
      </Drawer>
    </div>
  );
}
