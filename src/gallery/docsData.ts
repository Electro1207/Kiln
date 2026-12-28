/* Gallery-only: loads the generated docs, one file per group. */
import { prefetch } from "../kiln/feel";

export type Prop = { name: string; type: string; doc: string; def?: string; required?: boolean };
export type EntryDocs = { what: string; how: string[]; supports: string[]; keys: [string, string][]; parts: { name: string; doc?: string; props: Prop[] }[] };

const files = import.meta.glob<Record<string, EntryDocs>>(["./docs/*.json", "!./docs/counts.json"], { import: "default" });
export const loadGroup = (group: string) => prefetch(`docs:${group}`, files[`./docs/${group}.json`] ?? (() => Promise.resolve({} as Record<string, EntryDocs>)), Infinity);

/** Start loading a group's docs (on hover of the tab), so the click shows them at once. */
export const warmDocs = (group: string) => void loadGroup(group).catch(() => {});
