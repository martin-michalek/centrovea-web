import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis: Lenis | undefined;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.11 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return;
  el.dataset.splitDone = "1";
  const walk = (node: Node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent!.split(/(\s+)/).forEach((w) => {
          if (!w.trim()) return frag.append(w);
          const o = document.createElement("span");
          o.style.cssText =
            "display:inline-block;overflow:hidden;vertical-align:top;padding:.06em .04em .16em;margin:-.06em -.04em -.16em";
          const i = document.createElement("span");
          i.className = "sw";
          i.style.display = "inline-block";
          i.textContent = w;
          o.append(i);
          frag.append(o);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && (n as Element).tagName !== "BR") walk(n);
    });
  };
  walk(el);
}

// Hero lines typed one after another; after each, the cursor moves on to the next line.
// data-type holds the milliseconds per character; characters come at an even pace and fade in,
// and a line marked data-type-join runs straight on from the one before. A data-type-end element appears once
// the line before it is typed: between two lines it shows mid-way, after the last at the end.
let typeRun = 0;

async function typeLines() {
  const lines = [...document.querySelectorAll<HTMLElement>("[data-type]")];
  if (!lines.length) return;
  const run = ++typeRun;
  const wait = (ms: number) =>
    new Promise<boolean>((r) => setTimeout(() => r(run === typeRun), ms));

  const ends = [...document.querySelectorAll<HTMLElement>("[data-type-end]")];
  const caret = document.createElement("span");
  caret.className = "caret";
  const chars = lines.map((el) => {
    const text = el.textContent!.trim();
    const shown = document.createElement("span");
    shown.setAttribute("aria-hidden", "true");
    const cs = [...text].map((ch) => {
      const s = document.createElement("span");
      s.className = "tc";
      s.textContent = ch;
      shown.append(s);
      return s;
    });
    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = text;
    el.replaceChildren(shown, sr);
    el.classList.add("typed");
    return cs;
  });

  for (let i = 0; i < lines.length; i++) {
    const ms = Number(lines[i].dataset.type) || 30;
    const goesOn = "typeJoin" in lines[i].dataset;
    const cs = chars[i];
    cs[0].before(caret);
    if (!(await wait(goesOn ? ms : i ? 450 : 700))) return;
    caret.classList.add("typing");
    for (const c of cs) {
      c.classList.add("on");
      c.after(caret);
      if (!(await wait(ms))) return;
    }
    if (lines[i + 1] && "typeJoin" in lines[i + 1].dataset) continue;
    caret.classList.remove("typing");
    const next = lines[i + 1];
    const after = ends.filter(
      (el) =>
        lines[i].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING &&
        !(next && next.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING),
    );
    if (after.length) reveal(after);
    if (!(await wait(700))) return;
  }

  if (!(await wait(2600))) return;
  gsap.to(caret, { opacity: 0, duration: 0.6, onComplete: () => caret.remove() });
}

function reveal(els: HTMLElement[]) {
  gsap.fromTo(
    els,
    { opacity: 0, y: 14, filter: "blur(6px)" },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1,
      ease: "expo.out",
      clearProps: "transform,filter",
      onComplete: () =>
        els.forEach((el) => el.matches(".btn") && el.classList.add("btn-shine")),
    },
  );
}

function openTarget() {
  const el =
    location.hash &&
    document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!el) return;
  const d = el.matches("details") ? el : el.querySelector("details.more");
  d?.setAttribute("open", "");
  // a sticky heading moves while scrolling, so scroll to the block that holds it
  const sticky = getComputedStyle(el).position === "sticky";
  (sticky ? el.parentElement! : el).scrollIntoView();
}
addEventListener("hashchange", openTarget);

function init() {
  openTarget();
  if (!location.hash) lenis?.scrollTo(0, { immediate: true });
  if (reduced) return;

  typeLines();

  document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
    splitWords(el);
    gsap.from(el.querySelectorAll(".sw"), {
      yPercent: 110,
      rotate: 4,
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.045,
      delay: Number(el.dataset.split) || 0.1,
    });
  });

  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "expo.out",
        stagger: 0.09,
        // hand the transform back to CSS, so that tilt and hover effects work
        onComplete: () =>
          els.forEach((el) => {
            el.removeAttribute("data-reveal");
            gsap.set(el, {
              clearProps: "opacity,transform,translate,rotate,scale",
            });
          }),
      }),
  });

  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    gsap.to(el, {
      yPercent: Number(el.dataset.parallax) * 100,
      ease: "none",
      scrollTrigger: {
        trigger: el.parentElement,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  document.querySelectorAll<HTMLElement>("[data-line]").forEach((el) => {
    gsap.fromTo(
      el,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        transformOrigin: "top",
        scrollTrigger: {
          trigger: el.parentElement,
          start: "top 70%",
          end: "bottom 60%",
          scrub: true,
        },
      },
    );
  });

  if (matchMedia("(hover: hover)").matches) {
    document.querySelectorAll<HTMLElement>(".tilt").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / r.height;
        const set = (k: string, v: string) => card.style.setProperty(k, v);
        set("--ry", `${(x - 0.5) * 8}deg`);
        set("--rx", `${(0.5 - y) * 8}deg`);
        set("--gx", `${x * 100}%`);
        set("--gy", `${y * 100}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }
}

document.addEventListener("astro:after-swap", () =>
  document.documentElement.classList.add("js"),
);
document.addEventListener("astro:page-load", () => {
  init();
  ScrollTrigger.refresh();
});
document.addEventListener("astro:before-swap", () => {
  typeRun++;
  ScrollTrigger.getAll().forEach((t) => t.kill());
});
document.addEventListener("toggle", () => ScrollTrigger.refresh(), true); // accordions change the page height
