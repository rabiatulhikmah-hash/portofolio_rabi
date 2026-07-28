// Cara pasang screenshot project:
// 1) taruh file gambar (jpg/png/webp) di folder "public/projects/", misalnya public/projects/flashid.png
// 2) isi field `image` di bawah dengan path-nya, contoh: image: '/projects/flashid.png'
// Kalau `image` masih null, card otomatis pakai tampilan gradient + icon (placeholder) — tidak akan pecah/broken image.
//
// Screenshot mobile app (portrait, misal dari HP)? Tambahin juga:
//   imageFit: 'contain',
// biar frame HP-nya tampil utuh di tengah (nggak kepotong atas-bawah).
// Kalau baris ini di-skip, defaultnya 'cover' (penuh/crop) — cocok buat screenshot web (landscape).


export const projects = [
  {
    name: 'FlashID',
    tag: 'Laravel News Portal',
    meta: 'Solo project · 2026',
    icon: 'newspaper',
    image: '/projects/portal.jpg',
    stack: ['Laravel 12', 'MySQL', 'Blade', 'Swiper.js', 'AOS.js', 'Cloudinary', 'Railway'],
    description:
      "Full relational schema designed solo — 4 core tables with cascade-delete from category → article and set-null from article → carousel, so nothing orphans and no live slide ever breaks. Built the entire MVC layer, the admin CRUD panel, and a glassmorphism public frontend with a Swiper-driven hero carousel and AOS scroll animation. Routed uploads through Cloudinary to dodge Railway's ephemeral filesystem, and wired GitHub → Railway CI/CD so every push redeploys itself.",
    liveUrl: 'https://flashid-news-portal-production.up.railway.app/',
    sourceUrl: 'https://github.com/rabiatulhikmah-hash/flashid-news-portal',
  },
  {
    name: 'Arabica Café',
    tag: 'REST API',
    meta: 'Solo project · 2026',
    icon: 'coffee',
    image: '/projects/arabica.jpg',
    stack: ['Laravel', 'MySQL', 'Eloquent ORM'],
    description:
      "A café ordering API over a 4-table schema with hasMany/belongsTo relations. Order history uses eager loading to pull a customer's full orders, items, and products in a fixed number of queries instead of N+1. Totals are recomputed server-side from live prices, and the whole multi-table write sits inside a DB transaction — a failure midway rolls back instead of leaving a half-finished order.",
    liveUrl: null,
    sourceUrl: 'https://github.com/rabiatulhikmah-hash/Arabica-cafe-Laravel-API',
  },
  {
    name: 'Oemah Keboen',
    tag: 'Tourism Reservation Website',
    meta: 'Team project, 4 members · 2026',
    icon: 'trees',
    image: '/projects/oemah.png',
    stack: ['PHP', 'MVC', 'MySQL'],
    description:
      'Built for a real fruit-picking tourism business in Samarinda under a signed client cooperation agreement — not a hypothetical brief. Owned documentation and QA: wrote the technical report, tested reservation / product / review flows against the schema, and helped integrate features from the frontend and backend leads.',
    liveUrl: null,
    sourceUrl: 'https://github.com/sapoteam/sapoteam',
  },
  {
    name: 'SPENLY',
    tag: 'Finance Analysis (Capstone)',
    meta: 'Capstone project · 2026',
    icon: 'trending-up',
    image: '/projects/spendly.jpg',
    stack: ['Python', 'Data Analysis'],
    description:
      'A capstone project analyzing personal income and expense data. Cleaned and structured raw transaction records, then built visual breakdowns of spending by category and how it shifts over time — turning a flat ledger into patterns someone can actually act on at a glance.',
    liveUrl: null,
    sourceUrl: null,
  },
  {
    name: 'FINCARE',
    tag: 'Java Desktop Finance App',
    meta: 'Team project · 2026',
    icon: 'monitor-smartphone',
    image: '/projects/fincare.png',
    stack: ['Java', 'Swing / JavaFX'],
    description:
      "A desktop financial-management application. Contributed to the UI layer — structuring layouts, aligning input flows with how people actually track income and expenses, and tightening the small interaction details that make a Swing/JavaFX interface feel less like a form and more like a tool people would return to.",
    liveUrl: null,
    sourceUrl: null,
  },
  {
    name: 'Laundry App',
    tag: 'Flutter Mobile App',
    meta: 'Mobile project · 2026',
    icon: 'shirt',
    image: '/projects/kiloan.png',
    imageFit: 'contain',
    stack: ['Flutter', 'Dart'],
    description:
      'A mobile app for managing laundry service orders. Designed and built the core screens — service selection, order flow, status tracking — keeping navigation shallow and layout uncluttered so placing an order takes only a few taps.',
    liveUrl: null,
    sourceUrl: null,
  },
];