(function () {
  var EV = window.EV;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var waLink = function (text) { return "https://wa.me/" + EV.whatsapp + "?text=" + encodeURIComponent(text); };

  // Menu mobile
  var burger = $(".burger"), nav = $(".nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("is-open"); });
  }

  // Semua link WhatsApp pakai pesan pembuka
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-wa") || "Halo Empat Visual, saya mau tanya jadwal foto wisuda.");
    a.target = "_blank"; a.rel = "noopener";
  });

  // Slider logo kampus (diulang 2x supaya bergulir tanpa putus)
  var mq = $("#marquee");
  if (mq) {
    var items = EV.logoKampus.map(function (k) {
      var inner = k.logo
        ? '<img src="' + esc(k.logo) + '" alt="' + esc(k.nama) + '" loading="lazy">'
        : '<span class="badge" role="img" aria-label="' + esc(k.nama) + '">' + esc(k.singkat) + "</span>";
      return '<div class="marquee__item" title="' + esc(k.nama) + '">' + inner + "</div>";
    }).join("");
    mq.innerHTML = items + items.replace(/<div class="marquee__item"/g, '<div class="marquee__item" aria-hidden="true"');
  }

  // Kartu galeri per kampus + pencarian
  var cards = $("#cards");
  if (cards) {
    var render = function (q) {
      q = (q || "").trim().toLowerCase();
      var list = EV.kampus.filter(function (k) { return !q || (k.nama + " " + k.singkat).toLowerCase().indexOf(q) > -1; });
      cards.innerHTML = list.length ? list.map(function (k) {
        return '<a class="card" href="galeri.html#' + k.slug + '">' +
          '<div class="card__img"><img src="' + esc(k.foto[0].src) + '" alt="Foto wisuda ' + esc(k.nama) + '" loading="lazy"></div>' +
          '<div class="card__body"><div class="card__title">' + esc(k.nama.toUpperCase()) + '</div>' +
          '<div class="card__meta">' + k.foto.length + " FOTO · LIHAT GALERI →</div></div></a>";
      }).join("") : '<p class="empty">Kampusmu belum ada di galeri. Tetap bisa booking, chat kami saja.</p>';
    };
    render("");
    var s = $("#cari");
    if (s) s.addEventListener("input", function () { render(s.value); });
  }

  // Halaman galeri
  var gal = $("#gallery");
  if (gal) {
    var slug = location.hash.slice(1) || new URLSearchParams(location.search).get("kampus") || EV.kampus[0].slug;
    window.addEventListener("hashchange", function () { location.reload(); });
    var k = EV.kampus.filter(function (x) { return x.slug === slug; })[0] || EV.kampus[0];
    document.title = "Galeri " + k.nama + " | Empat Visual";
    $("#crumb-now").textContent = k.singkat;
    $("#k-nama").textContent = k.nama;
    $("#k-desc").textContent = k.deskripsi;
    $("#k-count").textContent = k.foto.length + " foto";
    $("#band-title").innerHTML = "Wisuda di " + esc(k.singkat) + "? <em>Amankan jadwalmu lebih awal.</em>";
    $("#band-btn").href = waLink("Halo Empat Visual, saya mau booking foto wisuda " + k.nama + ". Tanggal wisuda saya: ");
    $("#chips").innerHTML = EV.kampus.map(function (x) {
      return '<a href="galeri.html#' + x.slug + '"' + (x.slug === k.slug ? ' class="is-active" aria-current="page"' : "") + ">" + esc(x.singkat) + "</a>";
    }).join("");
    gal.innerHTML = k.foto.map(function (f, i) {
      return '<button type="button" data-i="' + i + '" aria-label="Perbesar foto ' + esc(f.nama) + '"><img src="' + esc(f.src) + '" alt="' + esc(f.nama + " – wisuda " + k.nama) + '" loading="lazy"></button>';
    }).join("");

    // Lightbox
    var lb = $("#lb"), lbImg = $("#lb-img"), lbCap = $("#lb-cap"), cur = 0;
    var show = function (i) {
      cur = (i + k.foto.length) % k.foto.length;
      lbImg.src = k.foto[cur].src; lbImg.alt = k.foto[cur].nama;
      lbCap.textContent = k.foto[cur].nama + " · " + k.nama + "  (" + (cur + 1) + "/" + k.foto.length + ")";
    };
    var open = function (i) { show(i); lb.classList.add("is-open"); $(".lb__close").focus(); document.body.style.overflow = "hidden"; };
    var close = function () { lb.classList.remove("is-open"); document.body.style.overflow = ""; };
    gal.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) open(+b.getAttribute("data-i")); });
    $(".lb__close").addEventListener("click", close);
    $(".lb__prev").addEventListener("click", function () { show(cur - 1); });
    $(".lb__next").addEventListener("click", function () { show(cur + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
