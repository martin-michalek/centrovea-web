import { getCollection, getEntry } from "astro:content";

export const MGMT = "/what-we-do/management-services/";
export const ENG = "/what-we-do/software-engineering/";
export const dialogue = (interest?: string) =>
  `/dialogue/${interest ? `?interest=${interest}` : ""}`;

export async function page(id: string) {
  const entry = await getEntry("pages", id);
  if (!entry) throw new Error(`No content file src/content/pages/${id}.md`);
  return { ...entry.data, html: entry.rendered!.html };
}

const byOrder = (
  a: { data: { order: number } },
  b: { data: { order: number } },
) => a.data.order - b.data.order;
export const cases = async (line?: string) =>
  (await getCollection("cases", (c) => !line || c.data.line === line)).sort(
    byOrder,
  );
export const mandates = async () =>
  (await getCollection("mandates")).sort(byOrder);
export const products = async () =>
  (await getCollection("products")).sort(byOrder);
export const people = async () => (await getCollection("people")).sort(byOrder);

// "## Heading {#anchor}" in a content file sets the anchor; otherwise it is made from the heading text.
function heading(tag: string) {
  const inner = tag.replace(/^<h\d[^>]*>|<\/h\d>$/g, "");
  const own = inner.match(/\s*\{#([\w-]+)\}/);
  const html = inner.replace(/\s*\{#[\w-]+\}/, "");
  const text = html.replace(/<[^>]+>/g, "").replace(/&[^;]+;/g, " ");
  return {
    html,
    id:
      own?.[1] ??
      text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
  };
}

function split(html: string, level: 2 | 3) {
  return html
    .split(new RegExp(`(?=<h${level}[ >])`))
    .map((part) => {
      const h = part.match(
        new RegExp(`^<h${level}[^>]*>.*?</h${level}>`, "s"),
      )?.[0];
      return h
        ? { ...heading(h), body: part.slice(h.length).trim() }
        : { html: "", id: "", body: part.trim() };
    })
    .filter((s) => s.id || s.body);
}

export const sections = (html: string) => split(html, 2);

/** Turns every "### heading + text" into an accordion item. */
export const accordion = (html: string) =>
  split(html, 3)
    .map((s) =>
      s.id
        ? `<details id="${s.id}"><summary>${s.html}</summary><div>${s.body}</div></details>`
        : s.body,
    )
    .join("");

/** Keeps "### heading {#anchor}" as a normal heading with its anchor. */
export const subheads = (html: string) =>
  split(html, 3)
    .map((s) =>
      s.id
        ? `<div class="sub"><h3 id="${s.id}">${s.html}</h3>${s.body}</div>`
        : s.body,
    )
    .join("");
