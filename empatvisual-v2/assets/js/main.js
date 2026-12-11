/* Empat Visual v2 — render konten dari data.js + interaksi. Berjalan sebelum anim.js. */
(function () {
  var EV = window.EV;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var waLink = function (t) { return "https://wa.me/" + EV.whatsapp + "?text=" + encodeURIComponent(t); };
  var semua = function () {
    var out = [];
    EV.kampus.forEach(function (k) { k.foto.forEach(function (f) { out.push({ src: f.src, nama: f.nama, kampus: k.nama, singkat: k.singkat }); }); });
    return out;
  };

  // Menu mobile
  var burger = $(".burger"), nav = $(".nav");
  if (burger && nav) {
    burger.addEventListener("click", function () { var o = nav.classList.toggle("is-open"); burger.setAttribute("aria-expanded", o ? "true" : "false"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) nav.classList.remove("is-open"); });
  }

  // Link WhatsApp
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-wa") || "Halo Empat Visual, saya mau tanya jadwal foto wisuda.");
    a.target = "_blank"; a.rel = "noopener";
  });

  // Slideshow hero
  var frame = $("#slides");
  if (frame) {
    var picks = [
      { src: "assets/img/foto/untan-wilsa.jpg", cap: "WILSA · UNTAN" },
      { src: "assets/img/foto/polnep-zizi.jpg", cap: "ZIZI · POLNEP" },
      { src: "assets/img/foto/untan-syifa.jpg", cap: "SYIFA · UNTAN" },
      { src: "assets/img/foto/upb-viola.jpg", cap: "VIOLA · UPB" }
    ];
    frame.insertAdjacentHTML("afterbegin", picks.map(function (p, i) {
      return '<div class="slide' + (i === 0 ? " is-on" : "") + '"><img src="' + esc(p.src) + '" alt="Foto wisuda ' + esc(p.cap) + '"' + (i ? ' loading="lazy"' : "") + "></div>";
    }).join(""));
    var slides = frame.querySelectorAll(".slide"), bar = $("#slide-bar"), cur = 0;
    var go = function (i) {
      slides[cur].classList.remove("is-on");
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add("is-on");
      $("#slide-cap").textContent = picks[cur].cap;
      $("#slide-no").textContent = pad(cur + 1) + " / " + pad(slides.length);
      bar.classList.remove("is-run"); void bar.offsetWidth; bar.classList.add("is-run");
    };
    go(0);
    if (!reduce) setInterval(function () { if (!document.hidden) go(cur + 1); }, 6000);
  }

  // Slider logo kampus
  var mq = $("#marquee");
  if (mq) {
    var items = EV.logoKampus.map(function (k) {
      var inner = k.logo ? '<img src="' + esc(k.logo) + '" alt="' + esc(k.nama) + '" loading="lazy">'
        : '<span class="badge" role="img" aria-label="' + esc(k.nama) + '">' + esc(k.singkat) + "</span>";
      return '<div class="marquee__item" title="' + esc(k.nama) + '">' + inner + "</div>";
    }).join("");
    mq.innerHTML = items + items.replace(/<div class="marquee__item"/g, '<div class="marquee__item" aria-hidden="true"');
  }

  // Kalimat yang menyala kata demi kata saat di-scroll
  var st = $("#statement");
  if (st) {
    var gold = ["perjalananmu", "hangat,", "selamanya."];
    st.innerHTML = st.textContent.trim().split(/\s+/).map(function (w) {
      return '<span class="w' + (gold.indexOf(w) > -1 ? " gold" : "") + '">' + esc(w) + "</span> ";
    }).join("");
    var words = st.querySelectorAll(".w");
    var lit = function () {
      var r = st.getBoundingClientRect();
      var prog = reduce ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      var n = Math.round(prog * words.length);
      words.forEach(function (w, i) { w.classList.toggle("is-lit", i < n); });
    };
    addEventListener("scroll", lit, { passive: true }); addEventListener("resize", lit); lit();
  }

  // Strip kampus (geser horizontal)
  var strip = $("#strip");
  if (strip) {
    strip.innerHTML = EV.kampus.map(function (k, i) {
      return '<a class="kcard" href="galeri.html#' + k.slug + '">' +
        '<img src="' + esc(k.foto[0].src) + '" alt="Foto wisuda ' + esc(k.nama) + '" loading="lazy">' +
        '<div class="kcard__txt"><div class="kcard__no">' + pad(i + 1) + " — " + k.foto.length + " foto</div>" +
        '<h3 class="kcard__name">' + esc(k.nama) + '</h3><span class="kcard__go">LIHAT GALERI <span aria-hidden="true">→</span></span></div></a>';
    }).join("");
    var step = function (dir) {
      var c = strip.querySelector(".kcard"); var w = c ? c.getBoundingClientRect().width + 20 : 300;
      strip.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
    };
    $("#prev").addEventListener("click", function () { step(-1); });
    $("#next").addEventListener("click", function () { step(1); });
    strip.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
  }

  // Showcase 3 kolom dengan parallax beda kecepatan
  var show = $("#show");
  if (show) {
    var all = semua(), cols = [[], [], []];
    all.forEach(function (f, i) { cols[i % 3].push(f); });
    var speed = ["0.04", "-0.05", "0.06"];
    show.innerHTML = cols.map(function (col, c) {
      return '<div class="show__col"><div data-parallax="' + speed[c] + '" style="display:flex;flex-direction:column;gap:20px">' + col.map(function (f, j) {
        return '<figure data-reveal="wipe" style="--d:' + (c * 0.12 + j * 0.05).toFixed(2) + 's"><img src="' + esc(f.src) + '" alt="' + esc(f.nama + " – wisuda " + f.kampus) + '" loading="lazy"></figure>';
      }).join("") + "</div></div>";
    }).join("");
  }

  // Garis langkah booking terisi sesuai scroll
  var box = $("#steps");
  if (box) {
    var fill = $("#steps-fill"), lis = box.querySelectorAll("li");
    var prog = function () {
      var r = box.getBoundingClientRect();
      var p = reduce ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (innerHeight * 0.5)));
      fill.style.width = (p * 100).toFixed(1) + "%";
      lis.forEach(function (li, i) { li.classList.toggle("is-done", p >= i / (lis.length - 1) - 0.02); });
    };
    addEventListener("scroll", prog, { passive: true }); addEventListener("resize", prog); prog();
  }

  // Halaman galeri
  var gal = $("#gallery");
  if (gal) {
    var slug = location.hash.slice(1) || "semua";
    var k = EV.kampus.filter(function (x) { return x.slug === slug; })[0];
    var list = k ? k.foto.map(function (f) { return { src: f.src, nama: f.nama, kampus: k.nama }; }) : semua();
    var judul = k ? k.nama : "Semua Galeri";
    document.title = judul + " | Empat Visual";
    $("#crumb-now").textContent = k ? k.singkat : "SEMUA";
    $("#k-nama").textContent = judul;
    $("#k-desc").textContent = k ? k.deskripsi : "Kumpulan sesi wisuda Empat Visual dari berbagai kampus di Pontianak.";
    $("#k-count").textContent = list.length + " foto";
    $("#band-title").innerHTML = k ? "Wisuda di " + esc(k.singkat) + "? <em>Amankan jadwalmu lebih awal.</em>" : "Wisuda sebentar lagi? <em>Amankan jadwalmu lebih awal.</em>";
    $("#band-btn").href = waLink("Halo Empat Visual, saya mau booking foto wisuda" + (k ? " " + k.nama : "") + ". Tanggal wisuda saya: ");
    $("#chips").innerHTML = ['<a href="galeri.html#semua"' + (!k ? ' class="is-active" aria-current="page"' : "") + ">SEMUA</a>"].concat(EV.kampus.map(function (x) {
      return '<a href="galeri.html#' + x.slug + '"' + (k && x.slug === k.slug ? ' class="is-active" aria-current="page"' : "") + ">" + esc(x.singkat) + "</a>";
    })).join("");
    window.addEventListener("hashchange", function () { location.reload(); });
    gal.innerHTML = list.map(function (f, i) {
      return '<button type="button" data-i="' + i + '" aria-label="Perbesar foto ' + esc(f.nama) + '"><img src="' + esc(f.src) + '" alt="' + esc(f.nama + " – wisuda " + f.kampus) + '" loading="lazy"></button>';
    }).join("");

    var lb = $("#lb"), lbImg = $("#lb-img"), lbCap = $("#lb-cap"), at = 0;
    var showLb = function (i) {
      at = (i + list.length) % list.length;
      lbImg.src = list[at].src; lbImg.alt = list[at].nama;
      lbImg.style.animation = "none"; void lbImg.offsetWidth; lbImg.style.animation = "";
      lbCap.textContent = list[at].nama + " · " + list[at].kampus + "  (" + (at + 1) + "/" + list.length + ")";
    };
    var open = function (i) { showLb(i); lb.classList.add("is-open"); $(".lb__close").focus(); document.body.style.overflow = "hidden"; };
    var close = function () { lb.classList.remove("is-open"); document.body.style.overflow = ""; };
    gal.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) open(+b.getAttribute("data-i")); });
    $(".lb__close").addEventListener("click", close);
    $(".lb__prev").addEventListener("click", function () { showLb(at - 1); });
    $(".lb__next").addEventListener("click", function () { showLb(at + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showLb(at - 1);
      if (e.key === "ArrowRight") showLb(at + 1);
    });
  }

  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
