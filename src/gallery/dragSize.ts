/* Gallery-only: a handle that resizes something. The size is written straight to the page, so a drag
   renders nothing in React; the caller hears about it through `onSize`. */
import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { movementOff, rubber } from "../kiln/feel";

type Point = { w: number; h: number };
type Options = {
  /** The size when the drag starts. */
  read: () => Point;
  /** Applies a size and returns what was really applied, after limits. */
  apply: (p: Point) => Point;
  reset: () => void;
};

export function useDragSize({ read, apply, reset }: Options) {
  const from = useRef<{ x: number; y: number; at: Point } | null>(null);
  const over = (el: HTMLElement, x: number, y: number) => { el.style.translate = x || y ? `${rubber(x, 48)}px ${rubber(y, 48)}px` : ""; };
  const end = (e: PointerEvent<HTMLElement>) => {
    if (!from.current) return;
    from.current = null;
    const el = e.currentTarget;
    const pulled = el.style.translate;
    el.style.translate = "";
    if (pulled) el.animate({ translate: [pulled, "0px 0px"] }, { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  };
  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.button) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      from.current = { x: e.clientX, y: e.clientY, at: read() };
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const f = from.current;
      if (!f) return;
      const want = { w: f.at.w + e.clientX - f.x, h: f.at.h + e.clientY - f.y };
      const got = apply(want);
      if (!movementOff(e.currentTarget)) over(e.currentTarget, want.w - got.w, want.h - got.h);
    },
    onPointerUp: end,
    onPointerCancel: end,
    onDoubleClick: reset,
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
      const d = { ArrowRight: [16, 0], ArrowLeft: [-16, 0], ArrowDown: [0, 8], ArrowUp: [0, -8] }[e.key];
      if (e.key === "Home") { e.preventDefault(); return reset(); }
      if (!d) return;
      e.preventDefault();
      const at = read();
      apply({ w: at.w + d[0], h: at.h + d[1] });
    },
  };
}
