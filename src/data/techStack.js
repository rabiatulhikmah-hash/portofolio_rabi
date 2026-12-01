// Expanded list of tools, languages & frameworks for the Skills section.
// `slug` maps to simpleicons.org's CDN (colored brand icon).
// `fallback` is an Icon name (see components/Icon) used if the logo fails to load.
// `category` groups tools for the interactive studio filter while keeping the dual marquee.

export const techCategories = [
  { id: 'all', label: 'All Toolkit' },
  { id: 'frontend', label: 'Frontend & Motion' },
  { id: 'backend', label: 'Backend & Cloud' },
  { id: 'data', label: 'AI, Data & Mobile' },
  { id: 'workflow', label: 'Design & Workflow' },
];

export const techStack = [
  // Frontend & Motion
  { name: 'React', slug: 'react', fallback: 'code-2', category: 'frontend', color: '#087EA4' },
  { name: 'TypeScript', slug: 'typescript', fallback: 'code-2', category: 'frontend', color: '#3178C6' },
  { name: 'JavaScript', slug: 'javascript', fallback: 'code-2', category: 'frontend', color: '#D4A017' },
  { name: 'Next.js', slug: 'nextdotjs', fallback: 'globe', category: 'frontend', color: '#151413' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', fallback: 'palette', category: 'frontend', color: '#06B6D4' },
  { name: 'Framer Motion', slug: 'framer', fallback: 'sparkles', category: 'frontend', color: '#7352F7' },
  { name: 'HTML5', slug: 'html5', fallback: 'code-2', category: 'frontend', color: '#E34F26' },
  { name: 'CSS3', slug: 'css', fallback: 'palette', category: 'frontend', color: '#1572B6' },
  { name: 'Vite', slug: 'vite', fallback: 'zap', category: 'frontend', color: '#646CFF' },
  { name: 'Bootstrap', slug: 'bootstrap', fallback: 'boxes', category: 'frontend', color: '#7952B3' },
  { name: 'Swiper.js', slug: 'swiper', fallback: 'boxes', category: 'frontend', color: '#0080FF' },
  { name: 'AOS.js', slug: null, fallback: 'sparkles', category: 'frontend', color: '#E84A5F' },

  // Backend & Cloud
  { name: 'Laravel', slug: 'laravel', fallback: 'server', category: 'backend', color: '#FF2D20' },
  { name: 'Node.js', slug: 'nodedotjs', fallback: 'server', category: 'backend', color: '#339933' },
  { name: 'Express.js', slug: 'express', fallback: 'server', category: 'backend', color: '#151413' },
  { name: 'PHP', slug: 'php', fallback: 'code-2', category: 'backend', color: '#777BB4' },
  { name: 'MySQL', slug: 'mysql', fallback: 'database', category: 'backend', color: '#4479A1' },
  { name: 'PostgreSQL', slug: 'postgresql', fallback: 'database', category: 'backend', color: '#4169E1' },
  { name: 'Supabase', slug: 'supabase', fallback: 'database', category: 'backend', color: '#3ECF8E' },
  { name: 'Firebase', slug: 'firebase', fallback: 'cloud', category: 'backend', color: '#DD2C00' },
  { name: 'Prisma', slug: 'prisma', fallback: 'database', category: 'backend', color: '#2D3748' },
  { name: 'RESTful API', slug: null, fallback: 'server', category: 'backend', color: '#7352F7' },
  { name: 'Railway', slug: 'railway', fallback: 'cloud', category: 'backend', color: '#0B0D0E' },
  { name: 'Cloudinary', slug: 'cloudinary', fallback: 'cloud', category: 'backend', color: '#3448C5' },
  { name: 'Vercel', slug: 'vercel', fallback: 'cloud', category: 'backend', color: '#151413' },
  { name: 'Docker', slug: 'docker', fallback: 'boxes', category: 'backend', color: '#2496ED' },
  { name: 'Oracle', slug: null, fallback: 'database', category: 'backend', color: '#F80000' },

  // AI, Data & Mobile
  { name: 'Python', slug: 'python', fallback: 'cpu', category: 'data', color: '#3776AB' },
  { name: 'Pandas', slug: 'pandas', fallback: 'trending-up', category: 'data', color: '#150458' },
  { name: 'Scikit-Learn', slug: 'scikitlearn', fallback: 'cpu', category: 'data', color: '#F7931E' },
  { name: 'TensorFlow', slug: 'tensorflow', fallback: 'cpu', category: 'data', color: '#FF6F00' },
  { name: 'Tableau', slug: null, fallback: 'trending-up', category: 'data', color: '#E97627' },
  { name: 'Flutter', slug: 'flutter', fallback: 'monitor-smartphone', category: 'data', color: '#02569B' },
  { name: 'Dart', slug: 'dart', fallback: 'code-2', category: 'data', color: '#0175C2' },

  // Design & Workflow
  { name: 'Figma', slug: 'figma', fallback: 'pen-tool', category: 'workflow', color: '#F24E1E' },
  { name: 'Git', slug: 'git', fallback: 'git-branch', category: 'workflow', color: '#F05032' },
  { name: 'GitHub', slug: 'github', fallback: 'github', category: 'workflow', color: '#181717' },
  { name: 'Postman', slug: 'postman', fallback: 'wrench', category: 'workflow', color: '#FF6C37' },
];
