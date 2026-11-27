// Homepage behaviour: header state, active anchor, mobile menu close, contact bar, object filter.
// Every handler is assigned through on* properties; content works without scripting.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Header: thin line once the page scrolls.
const header = document.querySelector<HTMLElement>(".site-header");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu: close after choosing a section.
const menu = document.getElementById("mobile-menu") as (HTMLElement & { hidePopover?: () => void }) | null;
document.querySelectorAll<HTMLAnchorElement>("[data-menu-link]").forEach((a) => {
  a.onclick = () => menu?.hidePopover?.();
});

if ("IntersectionObserver" in window) {
  // Active anchor in the header nav.
  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>(".site-nav a[href^='#']").forEach((a) => links.set(a.hash.slice(1), a));
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = links.get(e.target.id);
      if (!link) continue;
      if (e.isIntersecting) {
        links.forEach((l) => l.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      }
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  // Contact bar on phones: shown once the first screen is passed.
  const bar = document.querySelector<HTMLElement>(".callbar");
  const hero = document.getElementById("hero");
  if (bar && hero) {
    new IntersectionObserver(([e]) => bar.classList.toggle("is-shown", !e.isIntersecting), { threshold: 0 }).observe(hero);
  }
}

// Object filter by region.
const filter = document.querySelector<HTMLElement>("[data-filter]");
const grid = document.querySelector<HTMLElement>("[data-objects]");
if (filter && grid) {
  const cards = Array.from(grid.querySelectorAll<HTMLElement>("[data-region]"));
  const buttons = Array.from(filter.querySelectorAll<HTMLButtonElement>("button[data-value]"));
  const status = document.querySelector<HTMLElement>("[data-filter-status]");
  let timer = 0;
  const apply = (value: string) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.value === value)));
    const show = (c: HTMLElement) => value === "all" || c.dataset.region === value;
    const swap = () => {
      cards.forEach((c) => { c.hidden = !show(c); });
      grid.dataset.filtered = value === "all" ? "" : value;
      requestAnimationFrame(() => grid.classList.remove("is-switching"));
      const n = cards.filter(show).length;
      if (status) status.textContent = `Показано об'єктів: ${n}`;
    };
    window.clearTimeout(timer);
    if (reduceMotion) { swap(); return; }
    grid.classList.add("is-switching");
    timer = window.setTimeout(swap, 250);
  };
  buttons.forEach((b) => { b.onclick = () => apply(b.dataset.value || "all"); });
}
