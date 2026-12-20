// Shared behaviour of the online profile questionnaires (`#profile-form`): answers kept in this browser for
// 3 days, "Delete saved answers", character limits, "Other, please specify" fields, the list of answers that need
// attention under the Submit button, and sending.
//
// Markup it understands:
//   data-chars="400"       on a textarea: live counter (`#<id>-count`), invalid above the limit
//   data-one-of            on the first checkbox of a group: at least one box of that name must be ticked
//   data-specify="<name>"  on a hidden box with a textarea: shown (and required) while the option
//   data-when="<value>"    `value` of the group `name` is chosen
//   data-check             on a field whose custom validity the page sets in `validate`
//   data-label             the field's name in the list of answers that need attention
//   data-quiet             mark the field in red without a message below it (rating grids)
import { noEnterSubmit, sendForm, type Kind } from "./send-form";

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type Counts = Record<string, number>;
type Saved = Counts & {
  values: Record<string, (string | boolean)[]>;
  at: number;
};
const KEEP = 3 * 24 * 60 * 60 * 1000; // saved answers are deleted 3 days after the last change

export function initProfileForm(
  form: HTMLFormElement,
  o: {
    key: string;
    thanks: string;
    // repeatable rows: their counts are saved and rebuilt (null = the default) before the values are restored
    counts?: { get(): Counts; set(saved: Counts | null): void };
    restored?(): void;
    validate?(): void; // sets the custom validity of `data-check` fields; runs after every change
  },
) {
  const status = document.getElementById("form-status")!;
  const saved = document.getElementById("saved")!;
  const forget = document.getElementById("forget")!;
  const missing = document.getElementById("missing")!;
  const date = form.querySelector<HTMLInputElement>("input[type=date]");

  // character limits, "Other, please specify", page rules
  const chars = (f: HTMLTextAreaElement) => {
    const max = +f.dataset.chars!;
    const n = f.value.trim().length;
    const count = document.getElementById(`${f.id}-count`);
    if (count) {
      count.textContent = `${n} / ${max} characters`;
      count.classList.toggle("text-error", n > max);
    }
    f.setCustomValidity(
      n > max
        ? `Please shorten this answer to ${max} characters or fewer.`
        : "",
    );
  };
  function refresh() {
    form
      .querySelectorAll<HTMLTextAreaElement>("textarea[data-chars]")
      .forEach(chars);
    form
      .querySelectorAll<HTMLInputElement>("[data-one-of]")
      .forEach((f) =>
        f.setCustomValidity(
          form.querySelector(`[name="${f.name}"]:checked`)
            ? ""
            : "Please choose at least one option.",
        ),
      );
    form.querySelectorAll<HTMLElement>("[data-specify]").forEach((box) => {
      const on = !!form.querySelector(
        `[name="${box.dataset.specify}"][value="${box.dataset.when}"]:checked`,
      );
      box.hidden = !on;
      box.querySelectorAll<Field>("[name]").forEach((f) => (f.disabled = !on));
    });
    o.validate?.();
  }

  // keep answers on this device
  const named = () =>
    [...form.elements].filter(
      (f): f is Field =>
        "name" in f && !!(f as Field).name && (f as Field).name !== "website",
    );
  let timer: number | undefined;
  function save() {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      const values: Saved["values"] = {};
      for (const f of named()) {
        const v =
          f instanceof HTMLInputElement && /checkbox|radio/.test(f.type)
            ? f.checked
            : f.value;
        (values[f.name] ??= []).push(v);
      }
      try {
        localStorage.setItem(
          o.key,
          JSON.stringify({ ...o.counts?.get(), values, at: Date.now() }),
        );
        saved.textContent = `Saved in this browser at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}, kept for 3 days.`;
        forget.hidden = false;
      } catch {}
    }, 400);
  }
  let data: Saved | null = null;
  try {
    data = JSON.parse(localStorage.getItem(o.key) ?? "null");
    if (data && !(Date.now() - data.at < KEEP)) {
      localStorage.removeItem(o.key);
      data = null;
    }
  } catch {}
  o.counts?.set(data);
  if (data) {
    const left = Object.fromEntries(
      Object.entries(data.values).map(([k, v]) => [k, [...v]]),
    );
    for (const f of named()) {
      const v = left[f.name]?.shift();
      if (v === undefined) continue;
      if (typeof v === "boolean") (f as HTMLInputElement).checked = v;
      else f.value = v;
    }
    o.restored?.();
    const until = new Date(data.at + KEEP).toLocaleDateString([], {
      day: "numeric",
      month: "long",
    });
    saved.textContent = `Your saved answers were restored. They are kept in this browser until ${until}.`;
    forget.hidden = false;
  }
  if (date && !date.value) date.valueAsDate = new Date();
  refresh();
  forget.addEventListener("click", () => {
    if (
      !confirm(
        "Delete all answers saved in this browser? This empties the form.",
      )
    )
      return;
    clearTimeout(timer);
    try {
      localStorage.removeItem(o.key);
    } catch {}
    form.reset();
    form.querySelectorAll(".field-error").forEach((m) => m.remove());
    form.querySelectorAll<Field>("[aria-invalid]").forEach(valid);
    missing.hidden = true;
    o.counts?.set(null);
    if (date) date.valueAsDate = new Date();
    refresh();
    forget.hidden = true;
    saved.textContent = "Your saved answers were deleted.";
  });

  // validation
  const checked = () =>
    [
      ...form.querySelectorAll<Field>(
        "[required],[data-chars],[data-check],[data-one-of]",
      ),
    ].filter((f) => !f.disabled && !f.closest("[hidden]"));
  const errorId = (f: Field) => `${f.id || f.name}-error`;
  function valid(f: Field) {
    document.getElementById(errorId(f))?.remove();
    f.removeAttribute("aria-invalid");
    if (f.dataset.desc) f.setAttribute("aria-describedby", f.dataset.desc);
    else f.removeAttribute("aria-describedby");
  }
  const check = (f: Field) => {
    if (f.validity.valid) {
      valid(f);
      return true;
    }
    f.setAttribute("aria-invalid", "true");
    if ("quiet" in f.dataset) return false;
    const id = errorId(f);
    let msg = document.getElementById(id);
    if (!msg) {
      msg = Object.assign(document.createElement("p"), {
        id,
        className: "field-error",
      });
      f.closest("div")!.append(msg);
    }
    msg.textContent = f.validity.customError
      ? f.validationMessage
      : (f.dataset.error ??
        (f.validity.typeMismatch || f.validity.patternMismatch
          ? "Please enter a valid email address."
          : "Please complete this field."));
    f.setAttribute(
      "aria-describedby",
      [id, f.dataset.desc].filter(Boolean).join(" "),
    );
    return false;
  };
  // list of answers that need attention under the Submit button, each a link to its field
  const name = (f: Field) => {
    const clean = (f.dataset.label ?? f.labels?.[0]?.textContent ?? f.name)
      .replace(/Internal use only|Optional|\*/g, "")
      .replace(/\s+/g, " ")
      .replace(/^([A-Z]\d+[a-z]?)(?=\S)/, "$1 ")
      .trim();
    return clean.length > 70 ? `${clean.slice(0, 67)}…` : clean;
  };
  function listMissing() {
    const bad = checked().filter((f) => f.hasAttribute("aria-invalid"));
    missing.hidden = !bad.length;
    missing.querySelector("ul")!.replaceChildren(
      ...bad.map((f) => {
        const a = Object.assign(document.createElement("a"), {
          href: `#${f.id}`,
          textContent: name(f),
          className: "text-accent underline",
        });
        a.addEventListener("click", (e) => {
          e.preventDefault();
          f.scrollIntoView({ block: "center" });
          f.focus({ preventScroll: true });
        });
        const li = document.createElement("li");
        li.append(a);
        return li;
      }),
    );
  }
  const changed = () => {
    refresh();
    form
      .querySelectorAll<Field>("[aria-invalid]")
      .forEach((f) => (checked().includes(f) ? check(f) : valid(f)));
    listMissing();
    save();
  };
  form.addEventListener("input", changed);
  form.addEventListener("change", changed);

  // submit
  noEnterSubmit(form);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    refresh();
    const bad = checked().filter((f) => !check(f));
    listMissing();
    if (bad.length) {
      status.textContent = `${bad.length} ${bad.length > 1 ? "answers need" : "answer needs"} your attention. They are marked in red.`;
      missing.focus();
      return;
    }
    status.textContent = "";
    const endpoint = form.getAttribute("action");
    if (!endpoint) {
      document.getElementById("preview-note")!.hidden = false;
      return;
    }
    try {
      const res = await sendForm(endpoint, form.dataset.profile as Kind, form);
      if (!res) return; // captcha closed, nothing sent
      if (!res.ok) throw new Error(String(res.status));
      try {
        localStorage.removeItem(o.key);
      } catch {}
      status.textContent = o.thanks; // the Submit button stays disabled (see sendForm)
    } catch (e) {
      status.textContent =
        (e as Error).message === "429"
          ? "A profile was already sent from your connection in the last 24 hours. Your answers are still saved on this device; please try again tomorrow."
          : "Your profile could not be sent. Your answers are still saved on this device; please try again in a few minutes.";
    }
  });

  return { save };
}
