/* Data dummy Empat Visual.
   Nanti diganti dari CMS / file JSON. Foto diambil dari Instagram @empatvisual. */
window.EV = {
  whatsapp: "6285171169585",
  whatsappLabel: "0851-7116-9585",
  instagram: "empatvisual",

  // Logo untuk slider kampus. "logo": null = lencana sementara (logo resmi menyusul dari klien).
  logoKampus: [
    { singkat: "UNTAN", nama: "Universitas Tanjungpura", logo: "assets/img/logo/untan.png" },
    { singkat: "POLNEP", nama: "Politeknik Negeri Pontianak", logo: "assets/img/logo/polnep.png" },
    { singkat: "IAIN", nama: "IAIN Pontianak", logo: "assets/img/logo/iain.png" },
    { singkat: "UPGRI", nama: "Universitas PGRI Pontianak", logo: null },
    { singkat: "UPB", nama: "Universitas Panca Bhakti", logo: null },
    { singkat: "POLTEKKES", nama: "Poltekkes Pontianak", logo: null },
    { singkat: "UMP", nama: "Universitas Muhammadiyah Pontianak", logo: null },
    { singkat: "POLTEQ", nama: "Polteq", logo: null },
    { singkat: "IBE", nama: "IBE Indonesia", logo: null },
    { singkat: "SAN AGUSTIN", nama: "San Agustin", logo: null }
  ],

  // Galeri per kampus
  kampus: [
    {
      slug: "untan", nama: "Universitas Tanjungpura", singkat: "UNTAN",
      deskripsi: "Sesi wisuda di sekitar kampus UNTAN dan lokasi pilihan di Pontianak.",
      foto: [
        { src: "assets/img/foto/untan-wilsa.jpg", nama: "Wilsa" },
        { src: "assets/img/foto/untan-syifa.jpg", nama: "Syifa" },
        { src: "assets/img/foto/untan-aries.jpg", nama: "Aries" }
      ]
    },
    {
      slug: "polnep", nama: "Politeknik Negeri Pontianak", singkat: "POLNEP",
      deskripsi: "Potret wisudawan Politeknik Negeri Pontianak.",
      foto: [{ src: "assets/img/foto/polnep-zizi.jpg", nama: "Zizi" }]
    },
    {
      slug: "iain", nama: "IAIN Pontianak", singkat: "IAIN",
      deskripsi: "Sesi indoor dan outdoor untuk wisudawan IAIN Pontianak.",
      foto: [
        { src: "assets/img/foto/iain-aini.jpg", nama: "Aini" },
        { src: "assets/img/foto/iain-lili.jpg", nama: "Lili" }
      ]
    },
    {
      slug: "upb", nama: "Universitas Panca Bhakti", singkat: "UPB",
      deskripsi: "Potret wisudawan Universitas Panca Bhakti.",
      foto: [
        { src: "assets/img/foto/upb-viola.jpg", nama: "Viola" },
        { src: "assets/img/foto/upb-ina.jpg", nama: "Ina Apriani" }
      ]
    },
    {
      slug: "upgri", nama: "Universitas PGRI Pontianak", singkat: "UPGRI",
      deskripsi: "Sesi wisuda bersama teman untuk wisudawan UPGRI.",
      foto: [{ src: "assets/img/foto/upgri-salsabila.jpg", nama: "Salsabila & Friends" }]
    },
    {
      slug: "san-agustin", nama: "San Agustin", singkat: "SAN AGUSTIN",
      deskripsi: "Sesi wisuda indoor untuk wisudawan San Agustin.",
      foto: [{ src: "assets/img/foto/sanagustin-ellvani.jpg", nama: "Ell Vani Shinta" }]
    }
  ]
};
