export const services = [
  {
    id: 'business',
    title: 'Business websites',
    lede: 'A distinctive home online for restaurants, cafés, boutiques and service providers.',
    includes: ['Bespoke page design', 'Content structure and copy layout', 'Contact and enquiry forms', 'Maps, hours and location details'],
    suitable: 'Independent businesses that want to be recognised for their character, not a template.',
    functionality: ['Menus, services or price lists', 'Booking or enquiry pathways', 'Image galleries', 'Third-party embeds such as reservations'],
    design: 'Editorial layouts, custom typography pairings and photography-led compositions shaped around the brand.',
    receives: 'A responsive, deployed website with its source code and guidance on updating content.',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce websites',
    lede: 'Storefronts and product catalogues designed for browsing as much as buying.',
    includes: ['Product and collection pages', 'Cart and checkout flow', 'Payment provider integration', 'Product imagery presentation'],
    suitable: 'Makers, boutiques and brands selling physical or digital products online.',
    functionality: ['Product filtering and categories', 'Hosted checkout through providers such as Stripe or Shopify', 'Order confirmation emails', 'Inventory from your store platform'],
    design: 'Considered product storytelling, lookbook-style layouts and calm, uncluttered purchase paths.',
    receives: 'A working storefront connected to your chosen commerce platform, ready to accept orders.',
  },
  {
    id: 'landing',
    title: 'Landing pages',
    lede: 'Single, purposeful pages for launches, campaigns, products and services.',
    includes: ['Narrative structure', 'Focused calls to action', 'Sign-up or enquiry capture', 'Social sharing metadata'],
    suitable: 'Launches, events, new products or any idea that needs one clear story told well.',
    functionality: ['Waitlist or newsletter forms', 'Scroll-driven storytelling', 'Video and media sections', 'Analytics setup'],
    design: 'Bold typographic statements, purposeful motion and a single memorable visual idea.',
    receives: 'A fast, focused page live on your domain, ready to share.',
  },
  {
    id: 'interactive',
    title: 'Custom interactive websites',
    lede: 'Immersive environments, animation and experimental interfaces.',
    includes: ['Interaction concepts', 'Custom animation systems', '3D or canvas elements where appropriate', 'Performance and accessibility fallbacks'],
    suitable: 'Brands, creatives and projects where the experience itself is the message.',
    functionality: ['WebGL and Three.js scenes', 'Scroll-linked animation', 'Browser games and playful interfaces', 'Reduced-motion alternatives'],
    design: 'Cinematic lighting, tactile motion and environments built specifically for the idea.',
    receives: 'An interactive website that stays usable on every device, with fallbacks where WebGL is unavailable.',
  },
] as const

export const deliverables = [
  'Website structure and planning',
  'Custom visual design',
  'Responsive layouts',
  'Navigation and user interface',
  'Forms and relevant integrations',
  'Animations and interactions',
  'Basic SEO setup',
  'Testing and deployment',
]

export const faqs = [
  {
    q: 'How long does a website take?',
    a: 'It depends on the scope. A focused landing page is quicker than a multi-page or e-commerce website. A realistic timeline is agreed during planning, once the requirements are clear.',
  },
  {
    q: 'Can I request a completely custom design?',
    a: 'Yes. Every Tessera project is designed from the ground up around your brand and goals, rather than adapted from a template.',
  },
  {
    q: 'Will the website work on mobile?',
    a: 'Yes. Every website is designed and tested across desktop, tablet and mobile devices.',
  },
  {
    q: 'Can I request changes?',
    a: 'Yes. Feedback rounds are built into the design and development stages, and the scope of revisions is agreed at the start.',
  },
  {
    q: 'Do you provide maintenance?',
    a: 'Ongoing support can be discussed as part of your project, depending on what your website needs after launch.',
  },
  {
    q: 'What do I need to provide?',
    a: 'Usually your logo and brand assets, written content, photography if you have it, and any accounts for services you want connected. Gaps can be planned for together.',
  },
  {
    q: 'How do I get started?',
    a: 'Send an enquiry through the contact page with a little about your project. We will reply to arrange a conversation about your goals.',
  },
]
