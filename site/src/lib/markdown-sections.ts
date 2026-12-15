import type { HastPluginEntry } from "satteri";
import type { Element, ElementContent, RootContent } from "hast";

// Lays out a markdown page like the .astro pages: the text before the first "##" becomes
// the Intro (first paragraph as the opening line), every "## heading + text" a Section band,
// tinted every other one. Markup mirrors Intro.astro and Section.astro, keep them in step.
// `looks` gives a section a layout look by its heading text, e.g. { Process: "v-steps" };
// a section with a look is laid out wide, like <Section wide>. Only runs for files under content/<dir>/.

const el = (
  tagName: string,
  className: string,
  children: ElementContent[],
  reveal = false,
): Element => ({
  type: "element",
  tagName,
  properties: {
    className: className.split(" "),
    ...(reveal && { dataReveal: "" }),
  },
  children,
});

const intro = ([opening, ...rest]: Element[]) =>
  el("section", "py-20 sm:py-28", [
    el(
      "div",
      `wrap grid gap-x-16 gap-y-8${rest.length ? " lg:grid-cols-[1.1fr_1fr]" : ""}`,
      [
        el("p", "opening max-w-4xl", opening.children, true),
        ...(rest.length ? [el("div", "flow", rest, true)] : []),
      ],
    ),
  ]);

const section = ([h2, ...body]: Element[], tint: boolean, look?: string) =>
  el(
    "section",
    `${look ? `${look} ` : ""}py-20 sm:py-28${tint ? " bg-mist" : ""}`,
    [
      look
        ? el("div", "wrap", [
            el("h2", "mb-8 max-w-4xl", h2.children, true),
            el("div", "min-w-0", [el("div", "flow", body, true)]),
          ])
        : el("div", "wrap grid gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]", [
            el("h2", "lg:sticky lg:top-32 lg:self-start", h2.children, true),
            el("div", "min-w-0", [
              el("div", "flow max-w-[72ch] text-[1.06rem]", body, true),
            ]),
          ]),
    ],
  );

export const markdownSections =
  (dir: string, looks: Record<string, string> = {}): HastPluginEntry =>
  ({ fileURL }) =>
    fileURL?.pathname.includes(`/content/${dir}/`) && {
      name: "markdown-sections",
      before(root, ctx) {
        const groups: Element[][] = [[]];
        for (const node of root.children as RootContent[]) {
          if (node.type === "text" && !node.value.trim()) continue;
          if (node.type === "element" && node.tagName === "h2") groups.push([]);
          // raw HTML blocks (e.g. <div data-draft>) are kept as they are
          groups.at(-1)!.push(node as Element);
        }
        const [head, ...rest] = groups;
        ctx.setField(root, "children", [
          ...(head.length ? [intro(head)] : []),
          ...rest.map((g, i) =>
            section(g, i % 2 === 0, looks[ctx.textContent(g[0])]),
          ),
        ]);
      },
    };

// Turns every "### question + answer" into an accordion item, anchored by the question text.
// Only runs for the file at content/<file>.
export const markdownAccordion =
  (file: string): HastPluginEntry =>
  ({ fileURL }) =>
    fileURL?.pathname.endsWith(`/content/${file}`) && {
      name: "markdown-accordion",
      before(root, ctx) {
        const items: Element[][] = [];
        for (const node of root.children as RootContent[]) {
          if (node.type === "text" && !node.value.trim()) continue;
          if (node.type === "element" && node.tagName === "h3") items.push([]);
          items.at(-1)?.push(node as Element);
        }
        ctx.setField(
          root,
          "children",
          items.map(([h3, ...answer]) => ({
            type: "element",
            tagName: "details",
            properties: {
              id: ctx
                .textContent(h3)
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, ""),
            },
            children: [
              {
                type: "element",
                tagName: "summary",
                properties: {},
                children: h3.children,
              },
              {
                type: "element",
                tagName: "div",
                properties: {},
                children: answer,
              },
            ],
          })),
        );
      },
    };
