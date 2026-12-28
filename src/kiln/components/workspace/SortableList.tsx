import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Reorder, useDragControls } from "motion/react";
import { GripVertical } from "lucide-react";
import { cn } from "../../cn";
import { useControllable } from "../../controllable";
import { springFirm } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { announce } from "../accessibility/announce";
import { useFeelProps, joinRefs, type FeelProps } from "../../feel";

/** Icons used by SortableList. Pass a partial via `icons` to swap any of them. */
export interface SortableListIcons {
  /** The drag handle at the start of each row. */
  grip: ReactNode;
}
export const sortableListIcons: SortableListIcons = { grip: <GripVertical /> };

export type SortableListProps<T> = {
  /** Controlled items in order. Leave out to let the list keep its own. */
  items?: T[];
  /** Where an uncontrolled list starts. Default empty. */
  defaultItems?: T[];
  /** Called with the new order, controlled or not. */
  onReorder?: (items: T[]) => void;
  /** A stable, unique key for an item. */ getKey: (item: T) => string;
  /** Text read out when an item moves, e.g. its title. */
  getLabel: (item: T) => string;
  /** Draws one item. */ renderItem: (item: T, index: number) => ReactNode;
  label: string;
  /** Override any UI text. Merged over `sortableListLabels`. */
  labels?: Partial<SortableListLabels>;
  /** Replace any built-in icon. Merged over `sortableListIcons`. */
  icons?: Partial<SortableListIcons>;
  className?: string;
  /** Accessibility features to add for this list only (adds to the person's settings). */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/** Text used by SortableList. Pass a partial via `labels` to translate or reword. */
export interface SortableListLabels {
  /** Live announcement after a keyboard move: "Title, position 2 of 5". */
  moved: (label: string, position: number, count: number) => string;
  /** aria-label of a drag handle: "Move Title, position 2 of 5". */
  handle: (label: string, position: number, count: number) => string;
}
export const sortableListLabels: SortableListLabels = {
  moved: (label, pos, n) => `${label}, position ${pos} of ${n}`,
  handle: (label, pos, n) => `Move ${label}, position ${pos} of ${n}`,
};

/**
 * A list reordered by dragging its handles. Keyboard: focus a handle and use
 * the Up and Down arrows (Home and End jump to either end).
 */
export function SortableList<T>(kilnProps: SortableListProps<T>) {
  const [{ items: itemsProp, defaultItems, onReorder: onReorderProp, getKey, getLabel, renderItem, label, labels, icons, className, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { rootProps } = useA11yProps(accessibilityFeatures, feel);
  const l = { ...sortableListLabels, ...labels };
  const ic = { ...sortableListIcons, ...icons };
  const [items, onReorder] = useControllable<T[]>(itemsProp, defaultItems ?? [], onReorderProp);
  const listRef = useRef<HTMLUListElement>(null);

  const moveTo = (from: number, to: number) => {
    if (to < 0 || to >= items.length || to === from) return;
    const next = items.slice();
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    onReorder(next);
    announce(l.moved(getLabel(it), to + 1, items.length), "assertive");
    const key = getKey(it);
    requestAnimationFrame(() => listRef.current?.querySelector<HTMLElement>(`[data-handle="${CSS.escape(key)}"]`)?.focus());
  };

  return (
    <Reorder.Group
        {...rootProps} ref={joinRefs(rootProps.ref, listRef)}
        axis="y"
        values={items}
        onReorder={onReorder}
        aria-label={label}
        className={cn("flex flex-col gap-2", className)}
      >
        {items.map((it, i) => (
          <Row
            key={getKey(it)}
            item={it}
            id={getKey(it)}
            label={getLabel(it)}
            index={i}
            count={items.length}
            handleLabel={l.handle}
            grip={ic.grip}
            onMove={(to) => moveTo(i, to)}
          >
            {renderItem(it, i)}
          </Row>
        ))}
      </Reorder.Group>
  );
}

function Row<T>({ item, id, label, index, count, onMove, handleLabel, grip, children }: {
  grip: ReactNode; handleLabel: SortableListLabels["handle"]; item: T; id: string; label: string; index: number; count: number; onMove: (to: number) => void; children: ReactNode;
}) {
  const controls = useDragControls();
  const [dragging, setDragging] = useState(false);
  const onKey = (e: KeyboardEvent) => {
    const to = e.key === "ArrowUp" ? index - 1 : e.key === "ArrowDown" ? index + 1 : e.key === "Home" ? 0 : e.key === "End" ? count - 1 : null;
    if (to == null) return;
    e.preventDefault();
    onMove(to);
  };
  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={controls}
      onDragStart={() => setDragging(true)}
      onDragEnd={() => setDragging(false)}
      transition={springFirm}
      layout="position"
      className={cn(
        "relative flex items-center gap-2 rounded-card bg-surface p-2 pr-4 transition-shadow duration-200",
        dragging ? "z-10 shadow-float" : "z-0",
      )}
      style={{ borderRadius: 12 }}
    >
      <button
        type="button"
        data-handle={id}
        aria-label={handleLabel(label, index + 1, count)}
        onPointerDown={(e) => {
          e.preventDefault();
          controls.start(e);
        }}
        onKeyDown={onKey}
        className={cn(
          "grid h-9 w-7 shrink-0 touch-none place-items-center rounded-control text-faint transition-colors hover:bg-raised hover:text-ink [&>svg]:size-4",
          dragging ? "cursor-grabbing text-ink" : "cursor-grab",
        )}
      >
        {grip}
      </button>
      <div className="min-w-0 flex-1">{children}</div>
    </Reorder.Item>
  );
}
