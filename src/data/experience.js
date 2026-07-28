// ─────────────────────────────────────────────────────────────────
// HOW TO ADD A LOGO TO A TIMELINE ENTRY
//
// Each card shows a small 40×40 logo badge (e.g. a university or
// company logo) — not a big photo — next to the date/status badges.
//
// 1. Drop your logo file into src/assets/journey/
//    (e.g. src/assets/journey/mulawarman.png)
//
// 2. Import it at the top of this file:
//      import mulawarmanLogo from '../assets/journey/mulawarman.png';
//      import mulawarmanLogo from '../assets/journey/mulawarman.png';
//      import mulawarmanLogo from '../assets/journey/mulawarman.png';
//      import mulawarmanLogo from '../assets/journey/mulawarman.png';
//      import mulawarmanLogo from '../assets/journey/mulawarman.png';
//
// 3. Set it on the matching entry below:
//      image: mulawarmanLogo,
//
// Until `image` is set, the badge automatically shows the entry's icon
// instead — nothing breaks if you leave it empty. Square logos (1:1),
// ideally PNG with a transparent or white background, look best since
// the badge uses object-fit: contain (the whole logo stays visible,
// nothing gets cropped).
// ─────────────────────────────────────────────────────────────────

import mulawarmanLogo from '../assets/journey/mulawarman.png';
import inforsaLogo from '../assets/journey/inforsa.png';
import codingcampLogo from '../assets/journey/codingcamp.jpg';
import asalabLogo from '../assets/journey/aslab.jpg';
import asahLogo from "../assets/journey/asah.jpg"
export const experience = [
  {
    id: 'mulawarman',
    type: 'education',
    icon: 'graduation-cap',
    title: 'Bachelor of Information Systems',
    org: 'Universitas Mulawarman',
    dateLabel: 'Aug 2024 — Present',
    status: 'ongoing',
    bullets: [
      'Full-time coursework in full-stack development and software engineering fundamentals, alongside the industry programs and roles below.',
    ],
    image: mulawarmanLogo,
    imageAlt: 'Rabiatul at Universitas Mulawarman',
  },
  {
    id: 'psd-staff',
    type: 'experience',
    icon: 'briefcase',
    title: 'Staff — Professional Skill Development (PSD)',
    org: 'INFORSA',
    dateLabel: 'Feb 2025 — Dec 2025',
    status: 'completed',
    bullets: [
      'Contributed to study clubs covering UI/UX',
      'Coordinated the I-TECH event as committee lead',
    ],
    image: inforsaLogo,
    imageAlt: 'Rabiatul at an INFORSA PSD event',
  },
  {
    id: 'teaching-assistant',
    type: 'experience',
    icon: 'users',
    title: 'Teaching Assistant',
    org: 'Introduction to Information Technology',
    dateLabel: 'Aug 2025 — Dec 2025',
    status: 'completed',
    bullets: [
      'Assisted students in understanding fundamental IT concepts through guided lab sessions',
    ],
    image: asalabLogo,
    imageAlt: 'Rabiatul assisting a lab session',
  },
  {
    id: 'coding-camp-dbs',
    type: 'education',
    icon: 'code-2',
    title: 'Coding Camp powered by DBS Foundation',
    org: 'Data Science & Machine Learning Track',
    dateLabel: 'Jan 2026 — Jul 2026',
    status: 'completed',
    bullets: [
      'Completed the full Data Science & Machine Learning track curriculum',
    ],
    image: codingcampLogo,
    imageAlt: 'Rabiatul at Coding Camp powered by DBS Foundation',
  },
  {
    id: 'asah-program',
    type: 'education',
    icon: 'sparkles',
    title: 'ASAH Program',
    org: 'AI & Fullstack Web Development Track',
    dateLabel: 'Aug 2026 — Present',
    status: 'ongoing',
    bullets: [
      'Accepted into the AI & Fullstack Web Development track, deepening full-stack range beyond the Laravel work above.',
    ],
    image: asahLogo,
    imageAlt: 'Rabiatul at the ASAH Program',
  },
];