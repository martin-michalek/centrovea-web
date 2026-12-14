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

function openTarget() {
  const el =
    location.hash &&
    document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!el) return;
  const d = el.matches("details") ? el : el.querySelector("details.more");
  d?.setAttribute("open", "");
  el.scrollIntoView();
}
addEventListener("hashchange", openTarget);

function init() {
  // ?drafts marks the texts waiting for approval, for the rest of the visit in this tab
  if (new URLSearchParams(location.search).has("drafts"))
    sessionStorage.drafts = "1";
  document.documentElement.classList.toggle(
    "show-drafts",
    "drafts" in sessionStorage,
  );
  openTarget();
  if (!location.hash) lenis?.scrollTo(0, { immediate: true });
  if (reduced) return;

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
document.addEventListener("astro:before-swap", () =>
  ScrollTrigger.getAll().forEach((t) => t.kill()),
);
document.addEventListener("toggle", () => ScrollTrigger.refresh(), true); // accordions change the page height
