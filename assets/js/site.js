/* CENTROVEA(TM) website proposal - menu, accordions, profile panels, Dialogue form, cookie banner.
   Vanilla JavaScript, no external libraries. */
(function () {
  "use strict";

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { return null; }
    return null;
  }

  /* Header hairline once the page scrolls */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* WHAT WE DO dropdown: hover on desktop, click on any device, Esc to close */
  document.querySelectorAll(".dd").forEach(function (dd) {
    var btn = dd.querySelector(".dd-btn");
    var closeTimer, hoverOpened = 0;
    function set(open) { dd.classList.toggle("open", open); btn.setAttribute("aria-expanded", open ? "true" : "false"); }
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      if (Date.now() - hoverOpened < 500) return; /* just opened by hover: keep it open */
      set(!dd.classList.contains("open"));
    });
    dd.addEventListener("mouseenter", function () {
      clearTimeout(closeTimer);
      if (!dd.classList.contains("open")) hoverOpened = Date.now();
      set(true);
    });
    dd.addEventListener("mouseleave", function () { closeTimer = setTimeout(function () { set(false); }, 180); });
    document.addEventListener("click", function (e) { if (!dd.contains(e.target)) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  });

  /* Mobile menu */
  var menuBtn = document.querySelector(".menu-btn");
  var mobileNav = document.querySelector(".mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var open = !mobileNav.classList.contains("open");
      mobileNav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  /* Accordions: one item open at a time within a group */
  document.querySelectorAll(".acc-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      var group = btn.closest("[data-acc-group]");
      if (group && !open) {
        group.querySelectorAll(".acc-btn[aria-expanded='true']").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      }
      btn.setAttribute("aria-expanded", open ? "false" : "true");
    });
  });
  /* Open the accordion named in the address (e.g. #asset-governance) */
  function openFromHash() {
    if (!location.hash) return;
    var target = document.getElementById(location.hash.slice(1));
    if (target && target.classList.contains("acc")) {
      var b = target.querySelector(".acc-btn");
      var group = target.closest("[data-acc-group]");
      if (group) group.querySelectorAll(".acc-btn").forEach(function (x) { x.setAttribute("aria-expanded", "false"); });
      if (b) b.setAttribute("aria-expanded", "true");
    }
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  /* Profile panels (C12) use the native <dialog> element: Esc closes, focus stays inside */
  document.querySelectorAll("[data-panel]").forEach(function (card) {
    card.addEventListener("click", function () {
      var dlg = document.getElementById(card.getAttribute("data-panel"));
      if (dlg && typeof dlg.showModal === "function") { dlg.showModal(); }
    });
  });
  document.querySelectorAll("dialog.panel").forEach(function (dlg) {
    var close = dlg.querySelector(".panel-close");
    if (close) close.addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  });

  /* Dialogue: skyline captions cross-fade every 6 seconds (stopped with reduced motion) */
  var cities = document.querySelectorAll(".city");
  if (cities.length) {
    var i = 0;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cities[0].classList.add("on");
    if (!reduce) {
      setInterval(function () {
        cities[i].classList.remove("on");
        i = (i + 1) % cities.length;
        cities[i].classList.add("on");
      }, 6000);
    }
  }

  /* Dialogue form */
  var form = document.getElementById("dialogue-form");
  if (form) {
    var interestMap = { management: "int-mgmt", engineering: "int-eng", careers: "int-careers" };
    var params = new URLSearchParams(window.location.search);
    var pre = params.get("interest");
    if (pre && interestMap[pre]) { document.getElementById(interestMap[pre]).checked = true; }

    function syncQualifying() {
      form.querySelectorAll("[data-qual]").forEach(function (q) {
        var box = document.getElementById(q.getAttribute("data-qual"));
        if (box) box.classList.toggle("show", q.checked);
      });
    }
    form.querySelectorAll("[data-qual]").forEach(function (q) { q.addEventListener("change", syncQualifying); });
    syncQualifying();

    function validate() {
      var ok = true;
      form.querySelectorAll(".field[data-required]").forEach(function (f) {
        var input = f.querySelector("input, select, textarea");
        var valid = input && input.value.trim() !== "";
        if (valid && input.type === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
        if (valid && input.type === "tel") valid = /^\+?[0-9 ()-]{7,}$/.test(input.value.trim());
        f.classList.toggle("invalid", !valid);
        if (!valid) ok = false;
      });
      var interestGroup = document.getElementById("interest-group");
      var anyInterest = form.querySelectorAll("input[name='interest']:checked").length > 0;
      interestGroup.classList.toggle("invalid", !anyInterest);
      if (!anyInterest) ok = false;
      var consentField = document.getElementById("consent-field");
      var consent = document.getElementById("consent").checked;
      consentField.classList.toggle("invalid", !consent);
      if (!consent) ok = false;
      return ok;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        var first = form.querySelector(".invalid input, .invalid select, .invalid textarea");
        if (first) first.focus();
        return;
      }
      /* Prototype: no data is sent. In production, post to the site's form handler with reCAPTCHA. */
      form.style.display = "none";
      var thanks = document.getElementById("thanks");
      thanks.classList.add("show");
      thanks.focus();
    });
  }

  /* Cookie banner (stands in for CookieYes in the prototype) */
  var cookie = document.getElementById("cookie");
  if (cookie) {
    var settings = cookie.querySelector(".settings");
    function decide(value) { store("centrovea-cookies", value); cookie.classList.remove("show"); }
    if (!store("centrovea-cookies")) cookie.classList.add("show");
    cookie.querySelector("[data-cookie='all']").addEventListener("click", function () { decide("all"); });
    cookie.querySelector("[data-cookie='necessary']").addEventListener("click", function () { decide("necessary"); });
    cookie.querySelector("[data-cookie='settings']").addEventListener("click", function () {
      if (settings.classList.contains("show")) {
        decide(document.getElementById("ck-stats").checked ? "all" : "necessary");
      } else {
        settings.classList.add("show");
        this.textContent = "Save settings";
      }
    });
    document.querySelectorAll("[data-open-cookies]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = store("centrovea-cookies");
        document.getElementById("ck-stats").checked = v === "all";
        cookie.classList.add("show");
      });
    });
  }
})();
