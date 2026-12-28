import { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../../cn";
import { useA11yProps, type AccessibilityFeaturesProp } from "../../a11y";
import { useFeelProps, type FeelProps } from "../../feel";

/** Text used by NotFound. Pass a partial via `labels` to translate or reword. */
export interface NotFoundLabels {
  /** aria-label of the suggestions nav. */
  popularPages: string;
}
/** Icons used by NotFound. Pass a partial via `icons` to swap any of them. */
export interface NotFoundIcons {
  /** The arrow at the end of each suggestion. */
  arrow: ReactNode;
}
export const notFoundIcons: NotFoundIcons = { arrow: <ArrowRight /> };
export const notFoundLabels: NotFoundLabels = { popularPages: "Popular pages" };

export type NotFoundProps = {
  /** The large code, e.g. `"404"`. */ code?: string;
  title: ReactNode;
  /** Text under the title. */ body?: ReactNode;
  actions?: ReactNode;
  /** Places people usually look for instead. */
  suggestions?: { label: string; description?: string; href: string }[];
  /** Override any UI text. Merged over `notFoundLabels`. */
  labels?: Partial<NotFoundLabels>;
  /** Replace any built-in icon. Merged over `notFoundIcons`. */
  icons?: Partial<NotFoundIcons>;
  className?: string;
  /** Accessibility features to add for this block only. Adds to the person's own settings, never removes them. */
  accessibilityFeatures?: AccessibilityFeaturesProp;
} & FeelProps;

/** A 404 block: the code set large, a plain sentence, a way back, and likely destinations. */
export function NotFound(kilnProps: NotFoundProps) {
  const [{ code = "404", title, body, actions, suggestions, labels, icons, className, accessibilityFeatures }, feel] = useFeelProps(kilnProps);
  const { rootProps } = useA11yProps(accessibilityFeatures, feel);
  const l = { ...notFoundLabels, ...labels };
  const ic = { ...notFoundIcons, ...icons };
  return (
    <section {...rootProps} className={cn("@container w-full", className)}>
      <div className="grid grid-cols-1 gap-10 @4xl:grid-cols-2 @4xl:items-center">
        <div>
          <p aria-hidden className="text-[5.5rem] font-semibold leading-none tracking-[-0.05em] text-ink @2xl:text-[8rem]">{code}</p>
          <h1 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-ink text-balance @2xl:text-3xl">{title}</h1>
          {body && <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-ink">{body}</p>}
          {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {suggestions && suggestions.length > 0 && (
          <nav aria-label={l.popularPages}>
            <ul className="flex flex-col gap-2">
              {suggestions.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="group/s flex items-center gap-4 rounded-card bg-surface p-4 transition-colors duration-200 hover:bg-active">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.9375rem] font-medium text-ink">{s.label}</span>
                      {s.description && <span className="mt-0.5 block text-sm text-muted">{s.description}</span>}
                    </span>
                    <span aria-hidden className="grid shrink-0 place-items-center text-muted transition-transform duration-300 ease-out-soft group-hover/s:translate-x-1 [&>svg]:size-4">{ic.arrow}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
