// Cara pasang screenshot project:
// 1) taruh file gambar (jpg/png/webp) di folder "public/projects/", misalnya public/projects/flashid.png
// 2) isi field `image` di bawah dengan path-nya, contoh: image: '/projects/flashid.png'
// Kalau `image` masih null, card otomatis menampilkan artwork kanvas gradasi artistik + ikon.
//
// Dua project terbaru (2026) ditaruh di urutan 01 & 02 dengan flag `isNew: true`
// dan bisa langsung disesuaikan nama, deskripsi, link, maupun screenshot-nya.

export const projectCategories = [
  { id: 'all', label: 'All Works' },
  { id: 'fullstack', label: 'Full-Stack & Web' },
  { id: 'ai-data', label: 'AI & Data Science' },
  { id: 'app', label: 'Mobile & Desktop' },
];

export const projects = [
  {
    id: 'vokasee',
    indexLabel: '01',
    isNew: true,
    category: 'fullstack',
    name: 'Vokasee.id',
    tag: 'News Portal & Newsroom CMS',
    meta: '2026 · Internship · PT Barqun Digital Teknologi',
    icon: 'newspaper',
    image: '/projects/mockups/01-vokasee.webp',
    gradient: 'linear-gradient(135deg var(--in-oklab), #1D4ED8 0%, #3B9BFF 52%, #FACC15 100%)',
    accent: '#2563EB',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'Go (Gin)', 'PostgreSQL', 'Vitest'],
    summary:
      'Production news portal and editorial CMS featuring 4-tier RBAC, full technical SEO (JSON-LD, sitemap, OG), and PostgreSQL permission migrations.',
    description:
      'Production regional news portal and editorial CMS engineered during an internship at PT Barqun Digital Teknologi. Built role-based access control across four tiers (Super Admin, Admin, Editor, Writer) with permission-filtered navigation, protected routes, and multi-role account switching, alongside a complete SEO architecture (dynamic meta tags, canonical URLs, Open Graph/X cards, NewsArticle and BreadcrumbList JSON-LD, sitemap.xml, robots.txt), PostgreSQL permission migrations, and Vitest coverage.',
    liveUrl: 'https://vokasee.id/',
    sourceUrl: null,
  },
  {
    id: 'barqun-company-profile',
    indexLabel: '02',
    isNew: true,
    category: 'fullstack',
    name: 'Barqun Digital Teknologi',
    tag: 'Company Profile & CMS Website',
    meta: '2026 · Internship · Live Production',
    icon: 'globe',
    image: '/projects/mockups/02-barqun.webp',
    gradient: 'linear-gradient(135deg var(--in-oklab), #3B9BFF 0%, #9D7BFF 52%, #FF82B8 100%)',
    accent: '#3B9BFF',
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL', 'JWT'],
    summary:
      'Live company profile and protected admin CMS managing 60+ portfolio projects, blogs, and inquiries with JWT security and automated WebP optimization.',
    description:
      'Live corporate website and protected admin CMS built during an internship at PT Barqun Digital Teknologi to manage 60+ portfolio projects, services, blog articles, FAQs, contact inquiries, and activity logs. Implemented layered full-stack security (JWT auth, bcrypt hashing, parameterized MySQL queries, input validation, and rate limiting) paired with automated WebP image optimization for fast production delivery.',
    liveUrl: 'https://barqun.com/',
    sourceUrl: null,
  },
  {
    id: 'flashid',
    indexLabel: '03',
    isNew: false,
    category: 'fullstack',
    name: 'FlashID',
    tag: 'Laravel News Portal',
    meta: 'Solo Project',
    icon: 'newspaper',
    image: '/projects/mockups/03-flashid.webp',
    gradient: 'linear-gradient(135deg var(--in-oklab), #FF5E4D 0%, #D97724 52%, #7352F7 100%)',
    accent: '#D97724',
    stack: ['Laravel 12', 'MySQL', 'Blade', 'Swiper.js', 'AOS.js', 'Cloudinary', 'Railway'],
    summary:
      'Solo-built Laravel news portal over a 4-table relational schema with admin CRUD, Cloudinary media uploads, and automated Railway CI/CD.',
    description:
      "Full relational schema designed solo — 4 core tables with cascade-delete from category → article and set-null from article → carousel, so nothing orphans and no live slide ever breaks. Built the entire MVC layer, the admin CRUD panel, and a glassmorphism public frontend with a Swiper-driven hero carousel and AOS scroll animation. Routed uploads through Cloudinary to dodge Railway's ephemeral filesystem, and wired GitHub → Railway CI/CD so every push redeploys itself.",
    liveUrl: 'https://flashid-news-portal-production.up.railway.app/',
    sourceUrl: null,
  },
  {
    id: 'arabica-cafe',
    indexLabel: '04',
    isNew: false,
    category: 'fullstack',
    name: 'Arabica Café',
    tag: 'REST API Architecture',
    meta: 'Solo Project',
    icon: 'coffee',
    image: '/projects/mockups/04-arabica.webp',
    gradient: 'linear-gradient(135deg var(--in-oklab), #9A5B25 0%, #E84A5F 55%, #7352F7 100%)',
    accent: '#9A5B25',
    stack: ['Laravel', 'MySQL', 'Eloquent ORM', 'RESTful API', 'Postman'],
    summary:
      'Transactional café ordering REST API with eager-loaded order history, server-side total validation, and atomic MySQL write transactions.',
    description:
      "A café ordering API over a 4-table schema with hasMany/belongsTo relations. Order history uses eager loading to pull a customer's full orders, items, and products in a fixed number of queries instead of N+1. Totals are recomputed server-side from live prices, and the whole multi-table write sits inside a DB transaction — a failure midway rolls back instead of leaving a half-finished order.",
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: 'oemah-keboen',
    indexLabel: '05',
    isNew: false,
    category: 'fullstack',
    name: 'Oemah Keboen',
    tag: 'Tourism Reservation Website',
    meta: 'Team Project · 4 Members',
    icon: 'trees',
    image: '/projects/mockups/05-oemah.webp',
    gradient: 'linear-gradient(135deg var(--in-oklab), #1F8A65 0%, #0D84A8 55%, #7352F7 100%)',
    accent: '#1F8A65',
    stack: ['PHP', 'MVC', 'MySQL', 'Bootstrap', 'JavaScript'],
    summary:
      'Client tourism reservation platform for a Samarinda fruit-picking destination, covering reservation, catalog, and review flows with full QA.',
    description:
      'Built for a real fruit-picking tourism business in Samarinda under a signed client cooperation agreement — not a hypothetical brief. Owned documentation and QA: wrote the technical report, tested reservation / product / review flows against the schema, and helped integrate features from the frontend and backend leads.',
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: 'spenly',
    indexLabel: '06',
    isNew: false,
    category: 'ai-data',
    name: 'SPENLY',
    tag: 'Finance Analysis (Capstone)',
    meta: 'Capstone Project',
    icon: 'trending-up',
    image: '/projects/mockups/06-spenly.webp',
    gradient: 'linear-gradient(135deg var(--in-oklab), #0D84A8 0%, #1F8A65 52%, #F59E0B 100%)',
    accent: '#0D84A8',
    stack: ['Python', 'Pandas', 'Data Analysis', 'Tableau'],
    summary:
      'Personal finance analytics capstone transforming raw transaction ledgers into interactive category spending breakdowns and trend dashboards.',
    description:
      'A capstone project analyzing personal income and expense data. Cleaned and structured raw transaction records, then built visual breakdowns of spending by category and how it shifts over time — turning a flat ledger into patterns someone can actually act on at a glance.',
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: 'fincare',
    indexLabel: '07',
    isNew: false,
    category: 'app',
    name: 'FINCARE',
    tag: 'Java Desktop Finance App',
    meta: 'Team Project',
    icon: 'monitor-smartphone',
    image: '/projects/mockups/07-fincare.webp',
    gradient: 'linear-gradient(135deg var(--in-oklab), #4F46E5 0%, #0D84A8 55%, #1F8A65 100%)',
    accent: '#4F46E5',
    stack: ['Java', 'Swing / JavaFX', 'OOP'],
    summary:
      'Java desktop financial-management tool with streamlined income/expense input flows and clean OOP-structured Swing/JavaFX views.',
    description:
      'A desktop financial-management application. Contributed to the UI layer — structuring layouts, aligning input flows with how people actually track income and expenses, and tightening the small interaction details that make a Swing/JavaFX interface feel less like a form and more like a tool people would return to.',
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: 'laundry-app',
    indexLabel: '08',
    isNew: false,
    category: 'app',
    name: 'Laundry App',
    tag: 'Flutter Mobile App',
    meta: 'Mobile Project',
    icon: 'shirt',
    image: '/projects/mockups/08-laundry.webp',
    gradient: 'linear-gradient(135deg var(--in-oklab), #EC4899 0%, #7352F7 52%, #0D84A8 100%)',
    accent: '#EC4899',
    stack: ['Flutter', 'Dart', 'Mobile UI'],
    summary:
      'Uncluttered Flutter mobile interface for selecting laundry services, placing orders, and tracking live status in a few taps.',
    description:
      'A mobile app for managing laundry service orders. Designed and built the core screens — service selection, order flow, status tracking — keeping navigation shallow and layout uncluttered so placing an order takes only a few taps.',
    liveUrl: null,
    sourceUrl: null,
  },
];
