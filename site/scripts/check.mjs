// Checks the built site against docs/redesign-instructions.md (section 9.2 and the later additions).
// Run after a build: npm run check. Writes reports/check.md and reports/drafts.md.
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { join } from "node:path";

const PROD = process.env.PRODUCTION === "1";
const dist = new URL("../dist/", import.meta.url).pathname;
const base = (process.env.BASE ?? (PROD ? "/" : "/centrovea-web")).replace(
  /\/$/,
  "",
);
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16)),
    )
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const strip = (h) =>
  decode(
    h.replace(/<(script|style)[^>]*>.*?<\/\1>/gs, " ").replace(/<[^>]+>/g, " "),
  )
    .replace(/’/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const files = readdirSync(dist, { recursive: true }).filter((f) =>
  f.endsWith(".html"),
);
const all = files.map((f) => {
  const html = readFileSync(join(dist, f), "utf8");
  const main = html.match(/<main.*?<\/main>/s)?.[0] ?? "";
  return {
    path: "/" + f.replace(/index\.html$/, ""),
    html,
    main,
    text: strip(main),
    body: strip(html.match(/<body.*<\/body>/s)?.[0] ?? ""),
  };
});
const pages = all.filter((p) => p.main); // without redirect stubs
const get = (path) => pages.find((p) => p.path === path);

const results = [];
const check = (name, problems) =>
  results.push({ name, problems: [...new Set(problems)] });
const find = (re, key = "body", list = pages) =>
  list.flatMap((p) =>
    [...p[key].matchAll(re)].map(
      (m) =>
        `${p.path}: "${p[key].slice(Math.max(0, m.index - 25), m.index + m[0].length + 25)}"`,
    ),
  );
// the country list of the form is data, not text about a project
const noCountries = pages.map((p) => ({
  ...p,
  all: decode(
    p.html.replace(/<option.*?<\/option>|<option>[^<]*/gs, ""),
  ).replace(/’/g, "'"),
}));

// 1 names
const names = process.env.FORBIDDEN_NAMES;
if (names) {
  const list = readFileSync(names, "utf8")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  check(
    "Forbidden names",
    noCountries.flatMap((p) =>
      list
        .filter((n) => p.all.toLowerCase().includes(n.toLowerCase()))
        .map((_, i) => `${p.path}: name no. ${i + 1} found`),
    ),
  );
}
// 2 prices
check("No prices", [
  ...find(/(€|\bEUR|\bCHF|\bUSD|\$)\s?\d|\d\s?(€|EUR\b|CHF\b|USD\b)/g),
  ...find(/\bper hour\b|\/h\b|\bper day\b|\bday rate/gi),
]);
// 3 email
check("No email links", find(/mailto:|[\w.+-]+@[\w-]+\.[a-z]{2,}/gi, "html"));
// 4 placeholders
check("No placeholders", [
  ...find(/\[[^\]]*\]|\bTODO\b|lorem ipsum|Your Subtitle Goes Here|\{#/gi),
]);
// 5 drafts
const drafts = [];
for (const p of pages) {
  const tag = /<(\w+)[^>]*\sdata-draft="true"[^>]*>/g;
  let m,
    end = 0;
  while ((m = tag.exec(p.main))) {
    if (m.index < end) continue; // already inside a listed draft
    const same = new RegExp(`<(/?)${m[1]}\\b[^>]*>`, "g");
    same.lastIndex = m.index;
    let depth = 0,
      t;
    while ((t = same.exec(p.main))) {
      depth += t[1] ? -1 : 1;
      if (!depth) break;
    }
    end = t ? t.index : p.main.length;
    drafts.push([p.path, strip(p.main.slice(m.index, end))]);
  }
}
if (
  pages[0].html.includes("<footer") &&
  /<footer.*data-draft="true"/s.test(pages[0].html)
)
  drafts.push([
    "every page (footer)",
    strip(pages[0].html.match(/<footer.*?data-draft="true"[^>]*>(.*?)<\//s)[1]),
  ]);
if (PROD)
  check(
    "No drafts in production",
    drafts.map(([p, t]) => `${p}: ${t.slice(0, 70)}`),
  );
// 6 menu
check(
  "Menu: three items in order",
  pages.flatMap((p) => {
    const menus = [
      ...p.html.matchAll(/<nav[^>]*data-menu[^>]*>(.*?)<\/nav>/gs),
    ].map((m) =>
      [...m[1].matchAll(/<a href="([^"]+)"/g)]
        .map((a) => a[1].replace(base, ""))
        .filter((h) =>
          ["/who-we-are/", "/what-we-do/", "/dialogue/"].includes(h),
        )
        .join(),
    );
    return menus.length === 2 &&
      menus.every((m) => m === "/who-we-are/,/what-we-do/,/dialogue/")
      ? []
      : [`${p.path}: ${menus.join(" | ")}`];
  }),
);
// 7 button labels
const labels = [
  "Dialogue",
  "Request a proposal",
  "More →",
  "Full profile",
  "Show available slots",
  "Explore CENTROVEA™ Core →",
  "Explore CENTROVEA™ Code →",
  "Start the online profile questionnaire",
  "Start the online profile",
  "Add technology",
  "Add project",
  "Remove project",
  "Submit profile",
  "?",
  "Delete saved answers",
  "Cookie Settings",
  "Accept all",
  "Necessary only",
  "Settings",
  "",
];
check(
  "Button labels",
  pages.flatMap((p) =>
    [...p.html.matchAll(/<(a|button|span)\b([^>]*)>(.*?)<\/\1>/gs)]
      .filter((m) => m[1] === "button" || /class="btn /.test(m[2]))
      .map((m) => strip(m[3]))
      .filter((l) => !labels.includes(l))
      .map((l) => `${p.path}: ${l}`),
  ),
);
// 8 headings
check(
  "One H1 per page, equal to the page name",
  pages.flatMap((p) => {
    const h1 = [...p.html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map((m) =>
      strip(m[1]),
    );
    const title = decode(p.html.match(/<title>(.*?)<\/title>/s)[1]);
    return h1.length === 1 && title.startsWith(h1[0])
      ? []
      : [`${p.path}: ${h1.join(" | ")} / ${title}`];
  }),
);
check(
  "Heading order",
  pages.flatMap((p) => {
    let last = 1;
    return [...p.main.matchAll(/<h(\d)/g)].flatMap((m) => {
      const n = +m[1];
      const bad = n > last + 1;
      last = n;
      return bad ? [`${p.path}: jumps to h${n}`] : [];
    });
  }),
);
// 9 links
check(
  "Links and anchors",
  all.flatMap((p) =>
    [...p.html.matchAll(/(?:href|src)="([^"]+)"/g)].flatMap(([, raw]) => {
      const href = decode(raw);
      if (/^(https?:|data:)/.test(href)) return [];
      const url = new URL(href, `http://x${base}${p.path}`);
      if (!url.pathname.startsWith(base + "/") && url.pathname !== base)
        return [`${p.path}: ${href} misses the base path`];
      const path = decodeURIComponent(url.pathname.slice(base.length)) || "/";
      if (!/\.\w+$/.test(path) || path.endsWith(".html")) {
        const target = all.find((x) => x.path === path);
        if (!target) return [`${p.path}: ${href} does not exist`];
        return url.hash && !target.html.includes(`id="${url.hash.slice(1)}"`)
          ? [`${p.path}: anchor ${href} does not exist`]
          : [];
      }
      return existsSync(join(dist, path))
        ? []
        : [`${p.path}: ${href} does not exist`];
    }),
  ),
);
// 10 form
const form = get("/dialogue/").main;
check("Dialogue form", [
  ...(/<input[^>]*name="interest"[^>]*\schecked/.test(form)
    ? ["an interest box is ticked by default"]
    : []),
  ...["management", "engineering", "careers"]
    .filter((v) => !form.includes(`value="${v}"`))
    .map((v) => `interest ${v} missing`),
  ...[...form.matchAll(/<(?:input|select|textarea)[^>]*\sid="([^"]+)"[^>]*>/g)]
    .filter(
      ([tag, id]) => !form.includes(`for="${id}"`) && !tag.includes("checkbox"),
    )
    .map(([, id]) => `${id} has no label`),
]);
// 12 indexing
check(
  PROD ? "No noindex in production" : "noindex on every page",
  pages
    .filter((p) =>
      PROD && !/404|thank-you/.test(p.path)
        ? /name="robots"/.test(p.html)
        : !/content="noindex/.test(p.html),
    )
    .map((p) => p.path),
);
// later additions
check(
  "Founder quote exactly once",
  pages.flatMap((p) => p.body.match(/Most value is lost in the gap/g) ?? [])
    .length === 1
    ? []
    : ["the quote does not occur exactly once"],
);
check(
  "Address complete",
  pages.flatMap((p) =>
    [...p.body.matchAll(/Nevädzová/g)]
      .filter((m) => !/OC RETRO Building,? $/.test(p.body.slice(0, m.index)))
      .map(() => p.path),
  ),
);
check(
  "Banned strings",
  noCountries.flatMap((p) =>
    [
      "three to six weeks",
      "3 to 6 weeks",
      "Norway",
      "Norwegian",
      "tunnel",
      "camera",
      "best in-house",
      "life sciences",
      "appointed by",
      "employment contract",
      "named in the contract",
      "shareholder committee",
      "Book a capacity call",
      "Let's talk",
      "your time zone",
      "only way to contact",
      "Founder & Managing",
      "Advisory board",
    ]
      .filter((s) => p.all.toLowerCase().includes(s.toLowerCase()))
      .map((s) => `${p.path}: ${s}`),
  ),
);
check(
  "Banned strings in the three new mandate cases",
  ["facilities-carve-out", "outpatient-succession", "residential-care"].flatMap(
    (id) => {
      const c = readFileSync(
        new URL(`../src/content/cases/${id}.md`, import.meta.url),
        "utf8",
      );
      return ["hospitals", "breast", "rehabilitation"]
        .filter((s) => c.includes(s))
        .map((s) => `${id}: ${s}`);
    },
  ),
);
const clarity = strip(
  get("/what-we-do/").main.match(/<section id="clarity".*?<\/section>/s)?.[0] ??
    "",
);
check(
  "Clarity repeats nothing",
  clarity
    ? [
        "3 to 8 weeks",
        "2 to 4 weeks",
        "48 hours",
        "10 working days",
        "CET",
        "GDPR by default",
        "on site",
      ].filter((s) => clarity.toLowerCase().includes(s.toLowerCase()))
    : ["block missing"],
);
check(
  "Titles up to 60, descriptions up to 155 characters",
  pages.flatMap((p) => {
    const t = decode(p.html.match(/<title>(.*?)<\/title>/s)[1]);
    const d = decode(
      p.html.match(/name="description" content="([^"]*)"/)?.[1] ?? "",
    );
    return [
      ...(t.length > 60 ? [`${p.path}: title ${t.length}`] : []),
      ...(d.length > 155 ? [`${p.path}: description ${d.length}`] : []),
    ];
  }),
);

// figures that must agree, listed with their pages (section 3.2)
const figures = {
  "years of professional coding":
    /(\d+\+|at least \w+) years of professional coding/g,
  "Pilot Pod notice": /(\w+) working days' notice/g,
  "Framework notice": /notice period of (\w+ \w+)/g,
  "Operating Diagnostic":
    /(\w+ to \w+) weeks for a fixed fee|Diagnostic in (\d+ to \d+) weeks/g,
  Profiles: /[Pp]rofiles?(?: \w+)? within (\w+ hours)/g,
  Start: /[Ss]tart within (\w+ working days)/g,
  Answer: /within (two working days)/g,
};
const facts = Object.entries(figures).map(([k, re]) => {
  const by = {};
  for (const p of pages)
    for (const m of p.text.matchAll(re))
      (by[m.slice(1).find(Boolean)] ??= new Set()).add(p.path);
  return `- **${k}**\n${Object.entries(by)
    .map(([v, s]) => `  - ${v}: ${[...s].join(", ")}`)
    .join("\n")}`;
});
const terms = [
  "Operating Mandates",
  "Diagnostic phase",
  "assessment",
  "test sprint",
  "Cases",
  "experts",
]
  .map((t) => [
    t,
    pages
      .filter((p) =>
        new RegExp(`\\b${t}\\b`, t === "Cases" ? "" : "i").test(p.body),
      )
      .map((p) => p.path),
  ])
  .filter(([, p]) => p.length);

mkdirSync(new URL("../reports/", import.meta.url), { recursive: true });
const out = (f, t) =>
  writeFileSync(new URL(`../reports/${f}`, import.meta.url), t);
const failed = results.filter((r) => r.problems.length);
out(
  "check.md",
  `# Check report (${PROD ? "production" : "staging"}, ${pages.length} pages)\n\n${results.map((r) => `- ${r.problems.length ? "❌" : "✅"} ${r.name}${r.problems.map((x) => `\n  - ${x}`).join("")}`).join("\n")}${names ? "" : "\n- ⚠️ Forbidden names: not checked, set FORBIDDEN_NAMES to the path of the list"}\n\n## Figures and where they appear\n\n${facts.join("\n")}\n\n## Terms from the "Do not use" table, for a manual look\n\n${terms.map(([t, p]) => `- ${t}: ${p.join(", ")}`).join("\n")}\n`,
);
const byPage = Map.groupBy(drafts, ([p]) => p);
out(
  "drafts.md",
  `# Draft texts waiting for Kristian's approval (${drafts.length})\n\n${[...byPage].map(([p, d]) => `## ${p}\n\n${d.map(([, t], i) => `${i + 1}. ${t}`).join("\n")}`).join("\n\n")}\n`,
);
console.log(
  results
    .map(
      (r) =>
        `${r.problems.length ? "FAIL" : "ok  "} ${r.name}${r.problems
          .slice(0, 8)
          .map((x) => `\n       ${x}`)
          .join("")}`,
    )
    .join("\n"),
);
if (!names)
  console.log(
    "skip Forbidden names (set FORBIDDEN_NAMES to the path of the list)",
  );
console.log(`${drafts.length} draft texts, see reports/drafts.md`);
process.exit(failed.length ? 1 : 0);
