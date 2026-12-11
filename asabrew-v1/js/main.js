(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Pecah judul hero per kata untuk animasi naik bertahap */
  document.querySelectorAll("[data-split]").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(" ");
  });

  /* Render menu (halaman menu.html) */
  const menuRoot = document.getElementById("menu-root");
  if (menuRoot && window.renderAsaMenu) window.renderAsaMenu(menuRoot, document.getElementById("menu-chips"));

  /* Reveal saat masuk viewport */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal, .feature").forEach((el) => io.observe(el));

  /* Header mengecil saat scroll + tombol WA muncul */
  const nav = document.getElementById("nav");
  const fab = document.querySelector(".fab");
  const onScroll = () => {
    const y = window.scrollY;
    nav && nav.classList.toggle("is-scrolled", y > 10);
    fab && fab.classList.toggle("is-visible", y > 600);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Menu navigasi mobile */
  const toggle = document.querySelector(".nav__toggle");
  const links = document.getElementById("nav-links");
  if (toggle && links) {
    const set = (open) => { toggle.setAttribute("aria-expanded", open); links.classList.toggle("is-open", open); toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi"); };
    toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => set(false)));
  }

  /* Status buka/tutup real-time (WIB) */
  if (window.asaIsOpen) {
    const open = window.asaIsOpen();
    document.querySelectorAll("[data-status]").forEach((s) => {
      s.classList.toggle("is-open", open);
      const t = s.querySelector("[data-status-text]");
      if (t) t.textContent = open ? "Sedang buka" : "Sedang tutup";
    });
  }

  /* Parallax halus foto hero */
  const par = document.querySelector("[data-parallax]");
  if (par && !reduce) {
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700);
        par.style.translate = `0 ${y * 0.08}px`;
        ticking = false;
      });
    }, { passive: true });
  }

  /* Chip kategori aktif di halaman menu */
  const chips = document.querySelectorAll("#menu-chips .chip");
  if (chips.length) {
    const map = new Map([...chips].map((c) => [c.getAttribute("href").slice(1), c]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        chips.forEach((c) => c.classList.remove("is-active"));
        const c = map.get(e.target.id);
        if (c) { c.classList.add("is-active"); c.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" }); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".menu-cat").forEach((s) => spy.observe(s));
  }
})();
