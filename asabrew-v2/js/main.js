(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Halaman menu: render dari menu-data.js + pencarian */
  const root = $("#menu-root");
  if (root && window.renderAsaMenu) {
    window.renderAsaMenu(root, $("#menu-chips"));
    const input = $("#menu-search"), empty = $("#menu-empty");
    if (input) input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      let any = false;
      $$(".menu-cat").forEach((cat) => {
        const catHit = cat.querySelector(".menu-cat__title").textContent.toLowerCase().includes(q);
        let shown = 0;
        $$(".menu-item", cat).forEach((li) => {
          const hit = !q || catHit || li.textContent.toLowerCase().includes(q);
          li.classList.toggle("is-hidden", !hit); if (hit) shown++;
        });
        cat.classList.toggle("is-hidden", !shown); cat.classList.add("is-in");
        if (shown) any = true;
      });
      if (empty) empty.hidden = any;
    });
  }

  /* Status buka/tutup (WIB) */
  if (window.asaIsOpen) {
    const open = window.asaIsOpen();
    $$("[data-status]").forEach((s) => {
      s.classList.toggle("is-open", open);
      const t = $("[data-status-text]", s);
      if (t) t.textContent = open ? "Sedang buka" : "Sedang tutup";
    });
  }

  /* Muncul saat di-scroll */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  $$(".up, .menu-cat.reveal").forEach((el) => io.observe(el));

  /* Menu navigasi HP */
  const burger = $(".burger"), nav = $("#bar-nav");
  if (burger && nav) {
    const set = (open) => {
      burger.setAttribute("aria-expanded", open);
      burger.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      nav.classList.toggle("is-open", open);
    };
    burger.addEventListener("click", () => set(burger.getAttribute("aria-expanded") !== "true"));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => set(false)));
  }

  /* Chip kategori aktif (halaman menu) */
  const chips = $$("#menu-chips .chip");
  if (chips.length) {
    const map = new Map(chips.map((c) => [c.getAttribute("href").slice(1), c]));
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      chips.forEach((c) => c.classList.remove("is-active"));
      const c = map.get(e.target.id);
      if (c) { c.classList.add("is-active"); c.scrollIntoView({ block: "nearest", inline: "center" }); }
    }), { rootMargin: "-40% 0px -55% 0px" });
    $$(".menu-cat").forEach((s) => spy.observe(s));
  }
})();
