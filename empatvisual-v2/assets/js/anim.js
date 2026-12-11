/* Animasi Empat Visual: reveal saat scroll, header, parallax. Hormati prefers-reduced-motion. */
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Anak dari [data-stagger] muncul bergantian
  document.querySelectorAll("[data-stagger]").forEach(function (p) {
    var step = parseFloat(p.getAttribute("data-stagger")) || 0.08;
    Array.prototype.forEach.call(p.children, function (c, i) {
      if (!c.hasAttribute("data-reveal")) c.setAttribute("data-reveal", "");
      c.style.setProperty("--d", (i * step).toFixed(2) + "s");
    });
  });

  var els = document.querySelectorAll("[data-reveal]");
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(function (e) { e.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  // Header berubah saat halaman di-scroll
  var header = document.querySelector(".header");
  var onScroll = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 40); };

  // Parallax ringan untuk elemen [data-parallax]
  var px = document.querySelectorAll("[data-parallax]");
  var ticking = false;
  var update = function () {
    px.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var k = parseFloat(el.getAttribute("data-parallax")) || 0.15;
      var off = (r.top + r.height / 2 - innerHeight / 2) * -k;
      el.style.transform = "translate3d(0," + off.toFixed(1) + "px,0)";
    });
    ticking = false;
  };
  window.addEventListener("scroll", function () {
    onScroll();
    if (!reduce && px.length && !ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  onScroll();
  if (!reduce) update();
})();
