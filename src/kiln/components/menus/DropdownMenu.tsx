import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "../../cn";
import { springSnappy } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { AnchoredLayer, RowHighlight, optionClass, type Placement } from "../shared/Anchored";
import { useFeelProps, type FeelProps } from "../../feel";

export type MenuEntry =
  | { type?: "item"; label: string; icon?: ReactNode; shortcut?: string; onSelect?: () => void; danger?: boolean; disabled?: boolean }
  | { type: "checkbox"; label: string; checked: boolean; onCheckedChange: (v: boolean) => void; shortcut?: string; disabled?: boolean }
  | { type: "submenu"; label: string; icon?: ReactNode; items: MenuEntry[]; disabled?: boolean }
  | { type: "label"; label: string }
  | { type: "separator" };

const focusable = (e: MenuEntry) => e.type !== "separator" && e.type !== "label" && !("disabled" in e && e.disabled);

/** Icons used by DropdownMenu and ContextMenu. Pass a partial via `icons` to swap any of them. */
export interface DropdownMenuIcons {
  /** Tick on a checked checkbox item. */
  check: ReactNode;
  /** Arrow at the end of a submenu row. */
  submenu: ReactNode;
}
export const dropdownMenuIcons: DropdownMenuIcons = { check: <Check />, submenu: <ChevronRight /> };

type MenuContentProps = {
  open: boolean;
  onClose: (reason: "select" | "dismiss") => void;
  /** What the menu opens beside. */ anchor: RefObject<HTMLElement | null> | (() => DOMRect);
  items: MenuEntry[];
  /** Which side it opens on; it flips when there is no room. */ placement?: Placement;
  /** Menus that share a name hand over without closing first. */ group?: string;
  /** Gives focus back to the trigger on close. */ restoreFocus?: boolean;
  /** For submenus: Left arrow returns to the parent. */
  onBack?: () => void;
  label?: string;
  /** Narrowest it may be, in pixels. */ minWidth?: number;
  /** Which row is highlighted when the menu opens: the first, the last, or none (the default; the first arrow key picks). */
  initialFocus?: "first" | "last" | "none";
  /** Replace any built-in icon. Merged over `dropdownMenuIcons`. */
  icons?: Partial<DropdownMenuIcons>;
  /** Accessibility features for this menu panel only. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/** The panel of a menu. Shared by DropdownMenu and ContextMenu; submenus are nested MenuContents. */
export function MenuContent(kilnProps: MenuContentProps) {
  const [{ open, onClose, anchor, items, placement = "bottom-start", group, restoreFocus = true, onBack, label, minWidth = 208, initialFocus = "none", icons, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { rootProps } = useA11yProps(accessibilityFeatures, feel);
  const ic = useMemo(() => ({ ...dropdownMenuIcons, ...icons }), [icons]);
  const id = useId();
  const groupId = group ?? id;
  const panelRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const [active, setActive] = useState(-1);
  const [sub, setSub] = useState<number | null>(null);
  const [wasOpen, setWasOpen] = useState(open);
  const hoverTimer = useRef<number | undefined>(undefined);
  const typed = useRef({ text: "", at: 0 });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActive(-1);
      setSub(null);
    }
  }

  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => {
      panelRef.current?.focus({ preventScroll: true });
      if (initialFocus === "first") setActive(move(-1, 1));
      else if (initialFocus === "last") setActive(move(0, -1));
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const move = (from: number, dir: 1 | -1) => {
    const n = items.length;
    for (let k = 1; k <= n; k++) {
      const i = (((from + k * dir) % n) + n) % n;
      if (focusable(items[i])) return i;
    }
    return from;
  };

  const activate = (i: number) => {
    const e = items[i];
    if (!e || !focusable(e)) return;
    if (e.type === "submenu") { setSub(i); return; }
    if (e.type === "checkbox") { e.onCheckedChange(!e.checked); return; }
    if (e.type === "item" || e.type === undefined) {
      onClose("select");
      e.onSelect?.();
    }
  };

  const onKey = (ev: KeyboardEvent<HTMLDivElement>) => {
    if (ev.target !== panelRef.current) return;
    const k = ev.key;
    if (k === "ArrowDown") { ev.preventDefault(); setActive((a) => move(a < 0 ? -1 : a, 1)); }
    else if (k === "ArrowUp") { ev.preventDefault(); setActive((a) => move(a < 0 ? 0 : a, -1)); }
    else if (k === "Home") { ev.preventDefault(); setActive(move(-1, 1)); }
    else if (k === "End") { ev.preventDefault(); setActive(move(0, -1)); }
    else if (k === "Enter" || k === " ") { ev.preventDefault(); activate(active); }
    else if (k === "ArrowRight" && items[active]?.type === "submenu") { ev.preventDefault(); setSub(active); }
    else if (k === "ArrowLeft" && onBack) { ev.preventDefault(); onBack(); }
    else if (k === "Tab") { ev.preventDefault(); onClose("dismiss"); }
    else if (k.length === 1 && /\S/.test(k)) {
      const now = Date.now();
      typed.current.text = now - typed.current.at > 600 ? k : typed.current.text + k;
      typed.current.at = now;
      const q = typed.current.text.toLowerCase();
      const i = items.findIndex((e) => focusable(e) && "label" in e && e.label.toLowerCase().startsWith(q));
      if (i >= 0) setActive(i);
    }
  };

  const hoverRow = (i: number) => {
    setActive(i);
    window.clearTimeout(hoverTimer.current);
    const e = items[i];
    hoverTimer.current = window.setTimeout(() => setSub(e?.type === "submenu" && focusable(e) ? i : null), 110);
  };

  const subEntry = sub != null ? items[sub] : null;
  const subAnchor = useCallback(
    () => (sub != null && rowRefs.current[sub] ? rowRefs.current[sub]!.getBoundingClientRect() : new DOMRect()),
    [sub],
  );

  return (
    <AnchoredLayer
      open={open}
      onClose={() => onClose("dismiss")}
      anchor={anchor}
      placement={placement}
      offset={placement === "right-start" ? 2 : 6}
      group={groupId}
      restoreFocus={restoreFocus}
      layerRef={panelRef}
      role="menu"
      aria-label={label}
      tabIndex={-1}
      aria-activedescendant={active >= 0 ? `${id}-row-${active}` : undefined}
      onKeyDown={onKey}
      style={{ minWidth }}
      className="max-h-[min(24rem,80vh)] k-scroll overflow-y-auto"
    >
      <div {...rootProps} onPointerLeave={() => sub == null && setActive(-1)}>
        {items.map((e, i) => {
          if (e.type === "separator") return <div key={i} role="separator" className="-mx-1 my-1 h-px bg-line" />;
          if (e.type === "label") return <div key={i} className="px-2.5 pb-1 pt-2 text-xs text-muted">{e.label}</div>;
          const disabled = "disabled" in e && e.disabled;
          const danger = (e.type === "item" || e.type === undefined) && e.danger;
          const icon = "icon" in e ? e.icon : null;
          const shortcut = "shortcut" in e ? e.shortcut : null;
          return (
            <div
              key={i}
              ref={(el) => { rowRefs.current[i] = el; }}
              id={`${id}-row-${i}`}
              role={e.type === "checkbox" ? "menuitemcheckbox" : "menuitem"}
              aria-checked={e.type === "checkbox" ? e.checked : undefined}
              aria-haspopup={e.type === "submenu" ? "menu" : undefined}
              aria-expanded={e.type === "submenu" ? sub === i : undefined}
              aria-disabled={disabled || undefined}
              onPointerMove={() => !disabled && active !== i && hoverRow(i)}
              onClick={() => activate(i)}
              className={cn(optionClass, disabled && "opacity-40", danger ? "text-negative" : "text-ink")}
            >
              <RowHighlight on={active === i} />
              {e.type === "checkbox" ? (
                <span className="inline-flex size-4 text-accent">
                  <AnimatePresence initial={false}>
                    {e.checked && (
                      <motion.span initial={{ scale: 0.97, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={springSnappy} className="inline-flex [&>svg]:size-4 [&>svg]:[stroke-width:2.5]">
                        {ic.check}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              ) : icon ? (
                <span className={cn("inline-flex [&>svg]:size-4", danger ? "" : "text-muted")}>{icon}</span>
              ) : null}
              <span className="min-w-0 flex-1 truncate">{e.label}</span>
              {shortcut && <span className="pl-4 text-xs text-muted tabular">{shortcut}</span>}
              {e.type === "submenu" && <span className="grid text-muted [&>svg]:size-4" aria-hidden>{ic.submenu}</span>}
            </div>
          );
        })}
      </div>
      {subEntry?.type === "submenu" && sub != null && (
        <MenuContent
          key={sub}
          open
          items={subEntry.items}
          anchor={subAnchor}
          placement="right-start"
          group={groupId}
          restoreFocus={false}
          label={subEntry.label}
          icons={icons}
          accessibilityFeatures={accessibilityFeatures}
          onBack={() => {
            setSub(null);
            panelRef.current?.focus({ preventScroll: true });
          }}
          onClose={(reason) => {
            setSub(null);
            if (reason === "select") onClose("select");
            else panelRef.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </AnchoredLayer>
  );
}

export type DropdownTriggerProps = {
  ref: RefObject<HTMLButtonElement | null>;
  "aria-haspopup": "menu";
  "aria-expanded": boolean;
  onClick: () => void;
  onKeyDown: (e: KeyboardEvent) => void;
};

export type DropdownMenuProps = {
  items: MenuEntry[];
  /** Render the button that opens the menu, spreading the props onto it. */
  trigger: (props: DropdownTriggerProps & { open: boolean }) => ReactNode;
  /** Which side it opens on; it flips when there is no room. */ placement?: Placement;
  label?: string;
  /** Replace any built-in icon. Merged over `dropdownMenuIcons`. */
  icons?: Partial<DropdownMenuIcons>;
  /** Turn accessibility features on for the menu panel (it has no wrapper of its own, so the trigger is yours to configure). The panel is a static list that opens on demand: it needs no extra features beyond the page-wide ones (high contrast, large targets, text size). */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/** A menu that opens from a trigger. Items can be actions, checkboxes, labels, separators or submenus. */
export function DropdownMenu({ items, trigger, placement = "bottom-start", label, icons, accessibilityFeatures }: DropdownMenuProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      {trigger({
        ref,
        open,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        onClick: () => setOpen((o) => !o),
        onKeyDown: (e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); }
        },
      })}
      <MenuContent
        open={open}
        anchor={ref}
        items={items}
        placement={placement}
        label={label}
        icons={icons}
        accessibilityFeatures={accessibilityFeatures}
        onClose={(reason) => {
          setOpen(false);
          if (reason === "select") ref.current?.focus();
        }}
      />
    </>
  );
}
