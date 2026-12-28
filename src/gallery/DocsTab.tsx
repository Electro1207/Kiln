/* Gallery-only: the Docs tab of an entry. The data is generated from the components' own source by
   scripts/gen-docs.mjs, one file per group, and loaded when the tab is hovered or opened. */
import { useEffect, useState } from "react";
import { Kbd } from "../kiln/components/data-display/Kbd";
import { loadGroup, type EntryDocs } from "./docsData";

/** Backticks in the source comments become code. */
function Prose({ text }: { text: string }) {
  return <>{text.split(/(`[^`]+`)/).map((t, i) => (t.startsWith("`") ? <code key={i} className="rounded-[4px] bg-raised px-1 py-0.5 font-mono text-[0.92em]">{t.slice(1, -1)}</code> : t))}</>;
}

const H = ({ children }: { children: string }) => <h3 className="mb-2 text-[15px] font-semibold">{children}</h3>;

export function DocsTab({ group, id }: { group: string; id: string }) {
  const [docs, setDocs] = useState<EntryDocs | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    loadGroup(group).then((all) => live && setDocs(all[id] ?? null), () => live && setDocs(null));
    return () => { live = false; };
  }, [group, id]);
  if (docs === undefined) return <div className="min-h-60" aria-busy />;
  if (!docs) return <p className="text-muted">These docs didn't load. The Code tab has the full source, with a note on every prop.</p>;
  return (
    <div className="space-y-10">
      <section className="max-w-2xl">
        <H>What it does</H>
        <p className="text-[15px]"><Prose text={docs.what} /></p>
      </section>
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {docs.how.length > 0 && (
          <section>
            <H>How it works</H>
            <ul className="space-y-2">{docs.how.map((h) => <li key={h}><Prose text={h} /></li>)}</ul>
          </section>
        )}
        {docs.supports.length > 0 && (
          <section>
            <H>What it supports</H>
            <ul className="space-y-2">{docs.supports.map((h) => <li key={h}><Prose text={h} /></li>)}</ul>
          </section>
        )}
        {docs.keys.length > 0 && (
          <section>
            <H>Keyboard</H>
            <dl className="space-y-2.5">
              {docs.keys.map(([k, does]) => (
                <div key={k} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <dt className="shrink-0"><Kbd size="sm">{k}</Kbd></dt>
                  <dd>{does}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
      {docs.parts.filter((p) => p.props.length).map((part) => (
        <section key={part.name}>
          <h3 className="mb-2 font-mono text-[14px] font-medium">{`<${part.name}>`}</h3>
          {part.doc && <p className="mb-3 max-w-2xl"><Prose text={part.doc} /></p>}
          <dl className="divide-y divide-line border-y border-line">
            {part.props.map((p) => (
              <div key={p.name} className="grid gap-x-8 gap-y-1 py-3 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
                <dt className="min-w-0">
                  <code className="font-mono text-[13px] font-medium">{p.name}</code>
                  {p.required && <span className="ml-2 text-xs text-muted">required</span>}
                </dt>
                <dd className="min-w-0">
                  {p.doc && <p className="mb-1"><Prose text={p.doc} /></p>}
                  <code className="break-words font-mono text-[12.5px] text-muted">{p.type}{p.def && ` = ${p.def}`}</code>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <p className="max-w-2xl text-muted">
        It also takes the nine props every component has: <code className="font-mono text-[12.5px]">pressFeedback</code>, <code className="font-mono text-[12.5px]">successPulse</code>, <code className="font-mono text-[12.5px]">iconBlur</code>, <code className="font-mono text-[12.5px]">rubberBand</code>, <code className="font-mono text-[12.5px]">hitArea</code>, <code className="font-mono text-[12.5px]">quiet</code>, <code className="font-mono text-[12.5px]">primaryColor</code>, <code className="font-mono text-[12.5px]">secondaryColor</code> and <code className="font-mono text-[12.5px]">scale</code>. <a href="/tokens/feel" className="text-accent hover:underline">Try them</a>.
      </p>
    </div>
  );
}
