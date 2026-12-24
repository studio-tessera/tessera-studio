export type ProjectCategory =
  | 'Business Websites'
  | 'Interactive Experiences'
  | 'E-commerce'
  | 'Creative Concepts'

export type Project = {
  slug: string
  index: string
  title: string
  category: string
  categories: ProjectCategory[]
  year: string
  /** Honest framing of the project's origin. Never imply a client relationship that does not exist. */
  type: string
  summary: string
  role: string[]
  stack: string[]
  liveUrl?: string
  cover: { src: string; alt: string }
  gallery: { src: string; alt: string }[]
}

// Add future projects here; the portfolio, homepage and case-study routes read from this list.
export const projects: Project[] = [
  {
    slug: 'savore',
    index: '01',
    title: 'Savorè',
    category: 'Hospitality / Business Website',
    categories: ['Business Websites', 'Creative Concepts'],
    year: '2026',
    type: 'Studio project',
    summary:
      'A digital destination for a contemporary dining experience, combining elegant visual storytelling, sophisticated presentation and intuitive navigation.',
    role: ['Creative direction', 'UI / UX design', 'Front-end development'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    liveUrl: 'https://studio-tessera.github.io/Savore/',
    cover: {
      src: '/images/savore-hero.webp',
      alt: 'Plated dish in warm low light on a dark burgundy table, used as the Savorè hero image',
    },
    gallery: [
      { src: '/images/savore-desktop.webp', alt: 'Savorè homepage shown on a desktop display' },
      { src: '/images/savore-detail.webp', alt: 'Close detail of the Savorè menu interface' },
      { src: '/images/savore-mobile.webp', alt: 'Savorè website on a mobile phone' },
    ],
  },
  {
    slug: 'nexus-arcade',
    index: '02',
    title: 'Nexus Arcade',
    category: 'Interactive Website / Gaming',
    categories: ['Interactive Experiences', 'Creative Concepts'],
    year: '2026',
    type: 'Independent concept',
    summary:
      'An immersive browser-native gaming destination bringing together interactive games, distinctive visual direction and a cinematic digital environment.',
    role: ['Concept', 'Visual identity', 'Interaction design', 'Development'],
    stack: ['React', 'TypeScript', 'Canvas / WebGL', 'GSAP'],
    liveUrl: 'https://studio-tessera.github.io/Nexus-Arcade/',
    cover: {
      src: '/images/nexus-hero.webp',
      alt: 'Atmospheric violet and gold environment from the Nexus Arcade homepage',
    },
    gallery: [
      { src: '/images/nexus-desktop.webp', alt: 'Nexus Arcade game library shown on a desktop display' },
      { src: '/images/nexus-tablet.webp', alt: 'Nexus Arcade running on an iPad in landscape orientation' },
    ],
  },
]

export const portfolioCategories: ProjectCategory[] = [
  'Business Websites',
  'Interactive Experiences',
  'E-commerce',
  'Creative Concepts',
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}
