import { cloneElement, useCallback, useEffect, useId, useRef, useState, type ReactElement, type ReactNode, type Ref } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "../../cn";
import { easeOut, springSoft } from "../../motion";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { originFor, Portal, useAnchored, type Side } from "../shared/useOverlay";
import { CONTROL_FIT, useFeelProps, joinRefs, type FeelProps } from "../../feel";

/* One tooltip is open at a time. Leaving a trigger keeps its tooltip for a
   short grace period; if the pointer reaches another trigger in that time
   (across a toolbar gap, say), the old one vanishes and the new one appears
   in the same frame, with no fade on either: a clean hand-over, no flicker.
   For a moment after the last one closes, the next opens without delay. */
const GRACE_MS = 90;
const WARM_MS = 450;
let warmUntil = 0;
let current: { id: string; handOver: () => void } | null = null;

type TriggerProps = {
  ref?: Ref<HTMLElement>;
  onPointerEnter?: (e: React.PointerEvent) => void;
  onPointerLeave?: (e: React.PointerEvent) => void;
  onFocus?: (e: React.FocusEvent) => void;
  onBlur?: (e: React.FocusEvent) => void;
  onPointerDown?: (e: React.PointerEvent) => void;
  "aria-describedby"?: string;
};

export type TooltipProps = {
  /** What it shows. */ content: ReactNode;
  children: ReactElement<TriggerProps>;
  side?: Side;
  /** Delay before the first tooltip opens, in ms. */
  delay?: number;
  className?: string;
  /** Accessibility features to add here (`extendedTime` keeps the tip a little longer when the pointer slips off). Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/** The open-delay and close-grace timeouts, cleared on unmount. */
function useTimers() {
  const open = useRef<number | undefined>(undefined);
  const close = useRef<number | undefined>(undefined);
  const clearOpen = useCallback(() => window.clearTimeout(open.current), []);
  const clearAll = useCallback(() => {
    window.clearTimeout(open.current);
    window.clearTimeout(close.current);
  }, []);
  const startOpen = useCallback((fn: () => void, ms: number) => {
    open.current = window.setTimeout(fn, ms);
  }, []);
  const startClose = useCallback((fn: () => void, ms: number) => {
    window.clearTimeout(close.current);
    close.current = window.setTimeout(fn, ms);
  }, []);
  useEffect(() => clearAll, [clearAll]);
  return { clearOpen, clearAll, startOpen, startClose };
}

/**
 * A short label on hover or keyboard focus. Not for anything the user must read to act.
 * Meets WCAG 1.4.13: the pointer can move onto the tip without it closing, Esc dismisses it,
 * and it stays while the trigger is hovered or focused.
 */
export function Tooltip(kilnProps: TooltipProps) {
  const [{ content, children, side = "top", delay = 450, className, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { a11y, rootProps } = useA11yProps(accessibilityFeatures, feel, CONTROL_FIT);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const timers = useTimers();
  const { clearAll } = timers;
  const id = useId();
  const { setAnchor, floatingRef, placement, floatingStyle } = useAnchored(open, side, "center", 8);

  const reallyOpen = (now: boolean) => {
    if (current && current.id !== id) current.handOver();
    current = { id, handOver: () => { timers.clearAll(); setInstant(true); setOpen(false); } };
    setInstant(now);
    setOpen(true);
  };

  const show = () => {
    timers.clearAll();
    if (open) return;
    const warm = current !== null || Date.now() < warmUntil;
    if (warm) reallyOpen(true);
    else timers.startOpen(() => reallyOpen(false), delay);
  };

  const close = () => {
    timers.clearAll();
    setInstant(false);
    setOpen(false);
  };

  const hide = (grace = true) => {
    timers.clearOpen();
    if (!open || focused) return;
    if (grace) timers.startClose(close, a11y.extendedTime ? GRACE_MS * 3 : GRACE_MS);
    else close();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (clearAll(), setInstant(false), setOpen(false));
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (current?.id === id) current = null;
      warmUntil = Date.now() + WARM_MS;
    };
  }, [open, id, clearAll]);

  const p = children.props;
  const trigger = cloneElement(children, {
    ref: setAnchor as Ref<HTMLElement>,
    onPointerEnter: (e) => { p.onPointerEnter?.(e); if (e.pointerType === "mouse") show(); },
    onPointerLeave: (e) => { p.onPointerLeave?.(e); hide(); },
    onPointerDown: (e) => { p.onPointerDown?.(e); timers.clearOpen(); if (open) close(); },
    onFocus: (e) => { p.onFocus?.(e); if ((e.target as HTMLElement).matches(":focus-visible")) { setFocused(true); show(); } },
    onBlur: (e) => { p.onBlur?.(e); setFocused(false); timers.clearOpen(); if (open) close(); },
    "aria-describedby": open ? id : undefined,
  });

  const s = placement?.side ?? side;
  const offsetFrom = { top: { y: 4 }, bottom: { y: -4 }, left: { x: 4 }, right: { x: -4 } }[s];

  return (
    <>
      {trigger}
      <Portal>
        {/* `custom` reaches a child that is already leaving, so a hand-over can make its exit instant. */}
        <AnimatePresence custom={instant}>
          {open && (
            <motion.div
              key="tip"
              id={id}
              role="tooltip"
              {...rootProps} ref={joinRefs(rootProps.ref, floatingRef)}
              onPointerEnter={() => timers.clearAll()}
              onPointerLeave={() => hide()}
              initial={instant ? { opacity: 1 } : a11y.reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, ...offsetFrom }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              custom={instant}
              variants={{
                exit: (now: boolean) => (now ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, transition: { duration: 0.12, ease: easeOut } }),
              }}
              exit="exit"
              transition={springSoft}
              style={{ ...rootProps.style, ...floatingStyle, transformOrigin: originFor(placement) }}
              className={cn(
                "z-[60] max-w-64 rounded-[7px] bg-inverse px-2.5 py-1.5 text-[0.7812rem] font-medium leading-[18px] text-on-inverse shadow-float",
                "ring-1 ring-inset ring-inverse-ring",
                className,
              )}
            >
              {content}
              {placement && <Arrow side={placement.side} at={placement.arrow} />}
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </>
  );
}

function Arrow({ side, at }: { side: Side; at: number }) {
  const pos: React.CSSProperties =
    side === "top" ? { left: at - 4, bottom: -4 }
    : side === "bottom" ? { left: at - 4, top: -4 }
    : side === "left" ? { top: at - 4, right: -4 }
    : { top: at - 4, left: -4 };
  return <span aria-hidden className="absolute size-2 rotate-45 rounded-[1px] bg-inverse" style={pos} />;
}
