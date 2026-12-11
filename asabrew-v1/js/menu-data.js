/*
 * DATA MENU ASA BREW
 * Ubah nama/harga di sini saja — halaman menu akan otomatis ikut berubah.
 * Format item: [nama, harga dalam ribuan (null = belum ada harga), best seller (true/false)]
 * Sumber: papan menu (Mei 2026) + post Instagram (Nov 2026). Harga Tea Series belum terkonfirmasi.
 */
window.ASA_MENU = [
  { id: "signature", name: "Signature Coffee", note: "Tiga kopi andalan, tiga nama untuk harapan.", items: [["Asa", 18, true], ["Harapan", 20], ["Impian", 20]] },
  { id: "coffee", name: "Coffee", items: [["Caramel Latte", 25], ["Sea Salt Coffee", 22], ["Pistachio Latte", 25], ["Matcha Coffee Latte", 25], ["Butterscotch Latte", 25], ["Cafe Mocha", 25]] },
  { id: "americano", name: "Americano Series", items: [["Americano", 19], ["Berry Cano", 22], ["Mango Cano", 22], ["Shakerato Lychee", 22], ["Camel", 22], ["Peach Americano", 22]] },
  { id: "mocktail", name: "Mocktail", items: [["Lavender", 22], ["Strawberry Mojito", 22], ["Mango Mojito", 22], ["Sunset Rose", 20]] },
  { id: "tea", name: "Tea Series", items: [["Mango Tea", null], ["Berry Tea", null], ["Lemon Tea", null], ["Lychee Tea", null], ["Peach Tea", null]] },
  { id: "noncoffee", name: "Non Coffee", items: [["Matcha Latte", 22], ["Chocolate", 22], ["Red Velvet", 22], ["Taro", 22]] },
  { id: "mains", name: "Mains", items: [["Nasi Goreng Asa", 28, true], ["Nasi Goreng Kampung", 25], ["Nasi Goreng Ikan Asin", 25], ["Mie Goreng Asa", 22], ["Mie Nyemek Asa", 20], ["Mie Hun Goreng", 20]] },
  { id: "rice", name: "Rice Platter", items: [["Nasi Ayam Asam Manis", 30], ["Nasi Ayam Lada Hitam", 30], ["Nasi Ayam Saus Padang", 30], ["Nasi Ayam Teriyaki", 30], ["Nasi Sapi Lada Hitam", 33], ["Nasi Sapi Teriyaki", 33]] },
  { id: "pasta", name: "Pasta", items: [["Spaghetti Carbonara Beef", 30], ["Fettuccine Black Pepper", 30], ["Fettuccine Bolognese", 32]] },
  { id: "snacks", name: "Snacks", items: [["French Fries", 15], ["Fried Cassava", 15], ["Tahu Cabe Garam", 16], ["Pisang Goreng Keju Susu", 15], ["Chicken Popcorn", 22], ["Sandwich", 15]] },
  { id: "dimsum", name: "Dimsum", items: [["Siomay", 14], ["Lumpia", 14], ["Money Bag", 14], ["Mantau", 14], ["Pao Coklat", 14]] },
  { id: "tambahan", name: "Tambahan", items: [["Espresso Blend", 6], ["Espresso Arabica", 8], ["Telur", 5], ["Nasi Putih", 6], ["Mineral Water", 10]] }
];

/* Jam buka (WIB). close 24 = tengah malam. */
window.ASA_HOURS = { open: 9, close: 24 };

/* Mengembalikan true jika saat ini (WIB) Asa Brew sedang buka. */
window.asaIsOpen = function () {
  const now = new Date();
  const wib = new Date(now.getTime() + (now.getTimezoneOffset() + 420) * 60000);
  const h = wib.getHours() + wib.getMinutes() / 60;
  return h >= window.ASA_HOURS.open && h < window.ASA_HOURS.close;
};

/* Render menu ke dalam elemen target. opts.itemClass dll dipakai agar tiap versi bisa beda gaya. */
window.renderAsaMenu = function (target, nav) {
  const fmt = (p) => (p == null ? "Tanya kasir" : p + "K");
  if (nav) {
    nav.innerHTML = window.ASA_MENU.map((c) => `<a href="#${c.id}" class="chip">${c.name}</a>`).join("");
  }
  target.innerHTML = window.ASA_MENU.map((c) => `
    <section class="menu-cat reveal" id="${c.id}">
      <h2 class="menu-cat__title">${c.name}</h2>
      ${c.note ? `<p class="menu-cat__note">${c.note}</p>` : ""}
      <ul class="menu-list">
        ${c.items.map(([n, p, best]) => `
          <li class="menu-item">
            <span class="menu-item__name">${n}${best ? ' <span class="badge">Best seller</span>' : ""}</span>
            <span class="menu-item__dots" aria-hidden="true"></span>
            <span class="menu-item__price">${fmt(p)}</span>
          </li>`).join("")}
      </ul>
    </section>`).join("");
};
