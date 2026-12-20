// Sends a questionnaire to the form backend as JSON, already laid out as the notification email shows it:
// { kind, title, subject, name, email, website, captcha, sections: [{ title, blocks }] }, where a block is
// { question: "A1 Your role title…", answers: ["Senior Backend Engineer"] } or a subheading { heading: "Project 2" }.
// Every value is text the visitor saw (section heading, question number and text, field label), so the backend
// only checks, escapes and sends it, without knowing the forms.
// - A field's answer is "Label: value", or the value alone when it has no label of its own (one field per question,
//   ticked boxes, the fields inside a `data-list` list).
// - Several fields of one question (ticked boxes, a list, A3 total / executive) become answers of one block.
// - Repeated rows (`data-item` on each row) that hold their own questions (projects) get the row's legend as a
//   subheading, then their questions as usual. Rows of short fields (skills, sectors) become one numbered answer
//   each, "1. Area: Languages · Skill: Java", under the question around the rows, or `data-no` / `data-question` on
//   the rows' parent. A field's key is its `data-key`, else its name without prefix and row number
//   (skill_area → Area, b1_3_depth → Depth); a row's leading text (the sector name) is shown under its
//   `data-title-key`. Empty rows are left out.
export type Kind = "dialogue" | "swe" | "mgt";
export type Block =
  { question: string; answers: string[] } | { heading: string };
export type Section = { title: string; blocks: Block[] };
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const text = (el: Element | null | undefined) =>
  (el?.textContent ?? "")
    .replace(/Internal use only|Optional|\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// title, sender and subject of each form's email; `v` gives a field's answer by name
const FORMS: Record<
  Kind,
  {
    title: string;
    name: (v: (name: string) => string) => string;
    email: string;
    subject: (name: string, v: (name: string) => string) => string;
  }
> = {
  dialogue: {
    title: "Dialogue enquiry",
    name: (v) => `${v("first")} ${v("last")}`.trim(),
    email: "email",
    subject: (name, v) =>
      `Dialogue · ${v("interest") || "General"} · ${name}` +
      (v("company") ? `, ${v("company")}` : ""),
  },
  swe: {
    title: "Software Engineer Profile",
    name: (v) => v("k1"),
    email: "k2",
    subject: (name) => `Engineer profile · ${name}`,
  },
  mgt: {
    title: "Operating Management Profile",
    name: (v) => v("k1"),
    email: "k2",
    subject: (name) => `Management profile · ${name}`,
  },
};

// fields that count as answers: named, enabled, ticked if a box
function fields(form: HTMLFormElement) {
  return [...form.elements].filter((el): el is Control => {
    const f = el as Control;
    if (!f.name || f.disabled || f.type === "submit" || f.type === "button")
      return false;
    if (f.closest("[data-captcha]")) return false; // reCAPTCHA's own token field
    return !isBox(f) || (f as HTMLInputElement).checked;
  });
}
const isBox = (f: Control) => f.type === "checkbox" || f.type === "radio";

// what the visitor chose or typed: an option's or box's text, else the value
function valueOf(f: Control) {
  if (f instanceof HTMLSelectElement)
    return f.value && text(f.selectedOptions[0]);
  return isBox(f) ? text(f.labels?.[0]) || f.value : f.value.trim();
}

// number and text of the question an element belongs to, and its heading element
function head(el: Element | null | undefined) {
  const h = el?.closest(".q")?.querySelector("label, p");
  const no = text(h?.querySelector("span"));
  return { h, no, question: h ? text(h).replace(no, "").trim() : "" };
}

// question heading of a field and its answer line
function answer(f: Control, value: string) {
  const { h, no, question } = head(f);
  const own = f.labels?.[0];
  const label =
    isBox(f) || own === h || f.closest("[data-list]")
      ? ""
      : text(own) || f.getAttribute("aria-label") || "";
  const heading = `${no} ${question}`.trim() || label || cap(f.name);
  return {
    question: heading,
    line: label && label !== heading ? `${cap(label)}: ${value}` : value,
  };
}

export function emailSections(form: HTMLFormElement): Section[] {
  const sections: Section[] = [];
  const add = (title: string, block: Block) => {
    let s = sections.find((s) => s.title === title);
    if (!s) sections.push((s = { title, blocks: [] }));
    const last = s.blocks.at(-1);
    if (
      "question" in block &&
      last &&
      "question" in last &&
      last.question === block.question
    )
      last.answers.push(...block.answers);
    else s.blocks.push(block);
  };
  const sectionOf = (f: Control) => {
    const el = f.closest("section");
    return el && form.contains(el)
      ? text(el.querySelector("h2"))
      : text(f.closest("fieldset")?.querySelector("legend"));
  };

  // the repeated row being read; written out once its last field is read
  let row: { el: HTMLElement; fields: [Control, string][] } | null = null;
  const counts = new Map<string, number>();
  const flush = () => {
    if (!row) return;
    const { el, fields } = row;
    row = null;
    const filled = fields.filter(([, v]) => v);
    if (!filled.length) return;
    const section = sectionOf(filled[0][0]);
    if (el.querySelector(".q")) {
      add(section, { heading: text(el.querySelector(":scope > legend")) });
      for (const [f, v] of filled) {
        const { question, line } = answer(f, v);
        add(section, { question, answers: [line] });
      }
      return;
    }
    const parent = el.parentElement;
    const group = head(parent);
    const question =
      `${group.no || parent?.dataset.no || ""} ${group.question || parent?.dataset.question || ""}`.trim();
    const title = text(el.querySelector(":scope > span"));
    const parts = filled.map(([f, v]) => {
      const key =
        f.dataset.key ?? f.name.replace(/_\d+$/, "").split("_").pop()!;
      return `${cap(key.replace(/_/g, " "))}: ${v}`;
    });
    if (title)
      parts.unshift(`${cap(el.dataset.titleKey ?? "title")}: ${title}`);
    const n = (counts.get(el.dataset.item!) ?? 0) + 1;
    counts.set(el.dataset.item!, n);
    add(section, { question, answers: [`${n}. ${parts.join(" · ")}`] });
  };

  for (const f of fields(form)) {
    if (f.name === "website") continue; // honeypot, sent on its own
    const value = valueOf(f);
    const rowEl = f.closest<HTMLElement>("[data-item]");
    if (row && row.el !== rowEl) flush();
    if (rowEl && form.contains(rowEl)) {
      (row ??= { el: rowEl, fields: [] }).fields.push([f, value]);
      continue;
    }
    if (!value) continue;
    const { question, line } = answer(f, value);
    add(sectionOf(f), { question, answers: [line] });
  }
  flush();
  return sections;
}

export function emailPayload(kind: Kind, form: HTMLFormElement) {
  const all = fields(form);
  const v = (name: string) =>
    all
      .filter((f) => f.name === name)
      .map(valueOf)
      .filter(Boolean)
      .join(", ");
  const { title, email, ...o } = FORMS[kind];
  const name = o.name(v);
  return {
    kind,
    title,
    subject: o.subject(name, v),
    name,
    email: v(email),
    website: v("website"),
    sections: emailSections(form),
  };
}

declare const grecaptcha: {
  render(el: HTMLElement, o: object): number;
  reset(id: number): void;
};

// Google's reCAPTCHA script, loaded the first time a captcha is shown
let script: Promise<void> | undefined;
const loadCaptcha = () =>
  (script ??= new Promise<void>((resolve, reject) => {
    Object.assign(window, { onCaptchaLoad: resolve });
    document.head.append(
      Object.assign(document.createElement("script"), {
        src: "https://www.google.com/recaptcha/api.js?render=explicit&onload=onCaptchaLoad",
        async: true,
        onerror: () => {
          script = undefined; // a later Submit tries again
          reject(new Error("captcha"));
        },
      }),
    );
  }));

// the widget of each captcha modal, and what its next tick does
const widgets = new WeakMap<
  HTMLElement,
  { id: number; ticked: (token: string) => void }
>();

// Opens the form's captcha modal (components/Captcha.astro); resolves with the token once the visitor ticks the box,
// or with null when they close the modal (the X, Esc, a click beside it).
async function captchaToken(form: HTMLFormElement) {
  const modal = form.querySelector<HTMLElement>("[data-captcha]")!;
  const panel = modal.firstElementChild as HTMLElement;
  const el = modal.querySelector<HTMLElement>("[data-sitekey]")!;
  await loadCaptcha();
  const opener = document.activeElement as HTMLElement | null;
  modal.hidden = false;
  document.documentElement.style.overflow = "hidden";
  panel.focus();
  return new Promise<string | null>((resolve) => {
    const close = (token: string | null) => {
      modal.hidden = true;
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      modal.removeEventListener("click", onClick);
      opener?.focus();
      resolve(token);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(null);
      // keep Tab inside the modal; the widget's iframe is the only other stop
      if (e.key === "Tab" && !modal.contains(document.activeElement)) {
        e.preventDefault();
        panel.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (e.target === modal || (e.target as Element).closest("[data-close]"))
        close(null);
    };
    document.addEventListener("keydown", onKey);
    modal.addEventListener("click", onClick);

    const w = widgets.get(el);
    if (w) {
      w.ticked = close;
      grecaptcha.reset(w.id); // a token is used once
      return;
    }
    const n = { id: 0, ticked: close };
    widgets.set(el, n);
    n.id = grecaptcha.render(el, {
      sitekey: el.dataset.sitekey,
      theme: "dark",
      size: el.clientWidth < 304 ? "compact" : "normal", // narrow phones
      callback: (token: string) => n.ticked(token),
    });
  });
}

// The form is sent once: its Submit button is disabled before anything starts (a double click can't send twice)
// and enabled again only when sending failed or the captcha was closed, so the visitor can retry. First the backend
// is asked whether this connection may still send the form today (429 if not, and no captcha is shown); then the
// visitor ticks the captcha, and the form goes out with its token. null: the visitor closed the captcha.
export async function sendForm(
  endpoint: string,
  kind: Kind,
  form: HTMLFormElement,
) {
  const button = form.querySelector<HTMLButtonElement>("[type=submit]")!;
  button.disabled = true;
  try {
    const free = await fetch(`${endpoint}?kind=${kind}`);
    if (!free.ok) {
      button.disabled = false;
      return free;
    }
    const captcha = await captchaToken(form);
    if (!captcha) {
      button.disabled = false;
      return null;
    }
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...emailPayload(kind, form), captcha }),
    });
    button.disabled = res.ok;
    return res;
  } catch (e) {
    button.disabled = false;
    throw e;
  }
}

// Enter in a one-line field would submit the whole form; only the Submit button sends it.
export function noEnterSubmit(form: HTMLFormElement) {
  form.addEventListener("keydown", (e) => {
    if (
      e.key === "Enter" &&
      !e.isComposing &&
      e.target instanceof HTMLInputElement
    )
      e.preventDefault();
  });
}
