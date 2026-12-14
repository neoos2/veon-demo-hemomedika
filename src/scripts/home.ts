// Інтерактив головної: маршрутизатор ситуацій, панель «Записатися», меню, нитка маршруту, нижня панель.
// Без JS усі маршрути видно списком, посилання-якорі працюють.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Маршрутизатор: одна відкрита ситуація
const desk = window.matchMedia("(min-width:1024px)");
const sits = Array.from(document.querySelectorAll<HTMLAnchorElement>(".sit"));
const routes = Array.from(document.querySelectorAll<HTMLElement>(".route"));
function closeAll() {
  routes.forEach((r) => { r.dataset.open = "false"; });
  sits.forEach((s) => { s.setAttribute("aria-expanded", "false"); s.removeAttribute("aria-current"); });
}
function openRoute(id: string, focus = false) {
  routes.forEach((r) => { r.dataset.open = r.id === `route-${id}` ? "true" : "false"; });
  sits.forEach((s) => {
    const on = s.dataset.route === id;
    s.setAttribute("aria-expanded", String(on));
    if (on) s.setAttribute("aria-current", "true"); else s.removeAttribute("aria-current");
    if (on && focus) s.focus();
  });
}
sits.forEach((s, i) => {
  s.setAttribute("role", "button");
  s.setAttribute("aria-controls", `route-${s.dataset.route}`);
  s.addEventListener("click", (e) => {
    e.preventDefault();
    if (!desk.matches && s.getAttribute("aria-expanded") === "true") closeAll(); else openRoute(s.dataset.route!);
  });
  s.addEventListener("keydown", (e) => {
    if (e.key === " ") { e.preventDefault(); openRoute(s.dataset.route!); }
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (d && window.matchMedia("(min-width:1024px)").matches) {
      e.preventDefault();
      const n = sits[(i + d + sits.length) % sits.length];
      openRoute(n.dataset.route!, true);
    }
  });
});
const fromHash = location.hash.startsWith("#route-") ? location.hash.slice(7) : "";
const hashOk = sits.some((s) => s.dataset.route === fromHash);
if (hashOk) openRoute(fromHash); else if (desk.matches) openRoute(sits[0].dataset.route!); else closeAll();
desk.addEventListener("change", () => { if (desk.matches && !routes.some((r) => r.dataset.open === "true")) openRoute(sits[0].dataset.route!); });

// 2. Панель «Записатися»
const dlg = document.getElementById("book") as HTMLDialogElement | null;
if (dlg && typeof dlg.showModal === "function") {
  document.querySelectorAll<HTMLElement>("[data-open-book]").forEach((b) =>
    b.addEventListener("click", () => { menu(false); dlg.showModal(); }));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.querySelectorAll("[data-close-book]").forEach((a) => a.addEventListener("click", () => dlg.close()));
} else {
  document.querySelectorAll<HTMLElement>("[data-open-book]").forEach((b) =>
    b.addEventListener("click", () => { location.hash = "contacts"; }));
}

// 3. Меню на мобільному
const btn = document.querySelector<HTMLButtonElement>(".menu-btn");
function menu(open: boolean) {
  document.documentElement.classList.toggle("menu-open", open);
  btn?.setAttribute("aria-expanded", String(open));
}
btn?.addEventListener("click", () => menu(btn.getAttribute("aria-expanded") !== "true"));
document.querySelectorAll("#nav a").forEach((a) => a.addEventListener("click", () => menu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });

// 4. Нитка маршруту (десктоп): заповнення до активного блока
const secs = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
if (!reduce && "IntersectionObserver" in window && window.matchMedia("(min-width:1024px)").matches) {
  const paint = (idx: number) => secs.forEach((s, i) => {
    s.classList.toggle("is-passed", i <= idx);
    s.classList.toggle("is-active", i === idx);
  });
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) paint(secs.indexOf(e.target as HTMLElement));
  }, { rootMargin: "-35% 0px -60% 0px" });
  secs.forEach((s) => io.observe(s));
  paint(0);
} else {
  secs.forEach((s) => s.classList.add("is-passed"));
}

// 5. Нижня панель дії (мобільний) — після першого екрана
const dock = document.querySelector<HTMLElement>(".dock");
const hero = document.getElementById("hero");
if (dock && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => dock.classList.toggle("is-on", !e.isIntersecting), { threshold: 0, rootMargin: "-40% 0px 0px 0px" }).observe(hero);
}
