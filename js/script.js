"use strict";

/* --------------------------------------------------------------------------
   Footer copyright year
-------------------------------------------------------------------------- */
const yearEl = document.querySelector(".year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* --------------------------------------------------------------------------
   Mobile navigation
-------------------------------------------------------------------------- */
const headerEl = document.querySelector(".header");
const btnNavEl = document.querySelector(".btn-mobile-nav");

function setNavOpen(isOpen) {
  if (!headerEl || !btnNavEl) return;

  headerEl.classList.toggle("nav-open", isOpen);
  document.documentElement.classList.toggle("no-scroll", isOpen);
  btnNavEl.setAttribute("aria-expanded", String(isOpen));
  btnNavEl.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
}

if (btnNavEl) {
  btnNavEl.addEventListener("click", function () {
    setNavOpen(!headerEl.classList.contains("nav-open"));
  });
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && headerEl?.classList.contains("nav-open")) {
    setNavOpen(false);
    // preventScroll: focusing must not yank the page back to the header
    btnNavEl?.focus({ preventScroll: true });
  }
});

// The mobile menu is a full-screen overlay; if the viewport grows while it is
// open, drop back to the desktop layout instead of leaving the body unscrollable.
window.addEventListener("resize", function () {
  if (window.innerWidth > 944 && headerEl?.classList.contains("nav-open")) {
    setNavOpen(false);
  }
});

/* --------------------------------------------------------------------------
   Smooth scrolling for in-page links only
   (tel:, mailto: and external links must keep their default behaviour)
-------------------------------------------------------------------------- */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
const scrollBehavior = prefersReducedMotion ? "auto" : "smooth";

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  // The skip link must keep the browser's native behaviour, which also moves
  // keyboard focus to the target landmark.
  if (link.classList.contains("skip-link")) return;

  link.addEventListener("click", function (e) {
    const href = link.getAttribute("href");

    // Close the mobile overlay first: the viewport is locked while it is open,
    // so the page can only be scrolled once it unlocks.
    if (link.classList.contains("main-nav-link")) setNavOpen(false);

    if (href === "#") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: scrollBehavior });
      return;
    }

    const targetEl = document.querySelector(href);
    if (!targetEl) return;

    e.preventDefault();
    targetEl.scrollIntoView({ behavior: scrollBehavior });
  });
});

/* --------------------------------------------------------------------------
   Sticky header once the hero scrolls out of view
-------------------------------------------------------------------------- */
const sectionHeroEl = document.querySelector(".section-hero");

if (sectionHeroEl && "IntersectionObserver" in window) {
  const obs = new IntersectionObserver(
    function (entries) {
      document.body.classList.toggle("sticky", !entries[0].isIntersecting);
    },
    {
      root: null,
      threshold: 0,
      rootMargin: "-80px",
    }
  );

  obs.observe(sectionHeroEl);
}

/* --------------------------------------------------------------------------
   Fallback for browsers without flexbox gap support
-------------------------------------------------------------------------- */
(function checkFlexGap() {
  const flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";
  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));
  document.body.appendChild(flex);

  const isSupported = flex.scrollHeight === 1;
  flex.remove();

  if (!isSupported) document.body.classList.add("no-flexbox-gap");
})();
