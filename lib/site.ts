export const site = {
  name: 'Tessera Studio',
  tagline: 'Ideas shaped into experiences.',
  description:
    'Tessera is an independent creative studio designing and developing distinctive websites, thoughtful digital experiences and interactive web environments.',
  // Placeholder until the studio's real address is supplied. Override with NEXT_PUBLIC_CONTACT_EMAIL.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@tessera.studio',
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    'https://tessera.studio',
  // Add real profiles here when available; empty entries are not rendered.
  socials: [] as { label: string; href: string }[],
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/services', label: 'Services' },
  { href: '/studio', label: 'Studio' },
  { href: '/contact', label: 'Contact' },
] as const

export const serviceLinks = [
  { href: '/services#business', label: 'Business websites' },
  { href: '/services#ecommerce', label: 'E-commerce' },
  { href: '/services#landing', label: 'Landing pages' },
  { href: '/services#interactive', label: 'Interactive experiences' },
] as const

export const processSteps = [
  {
    title: 'Discovery',
    body: 'Understand the business, goals, audience and requirements.',
  },
  {
    title: 'Planning',
    body: 'Establish website structure, content hierarchy and creative direction.',
  },
  {
    title: 'Design & Development',
    body: 'Create the visual identity and develop the website.',
  },
  {
    title: 'Testing & Refinement',
    body: 'Test responsiveness, navigation, functionality and performance.',
  },
  {
    title: 'Launch',
    body: 'Finalise the project and deliver the website.',
  },
] as const
