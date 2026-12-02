// Business details used across the site and in the schema.org data.
// Safe to edit by hand. Keep name, phone and area identical to the Google Business Profile.

export const business = {
  name: 'Barks Woodworks',
  owner: 'Dave Barks',
  phone: '406-210-3947',
  phoneHref: 'tel:+14062103947',
  email: 'dave@barkswoodworks.com',
  url: 'https://barkswoodworks.com',
  baseTown: 'Bozeman',
  region: 'MT',
  hours: 'Mo-Fr 08:00-17:00',
};

// Towns with their own page get a slug. Towns without one are listed but not linked yet:
// a town page only goes live once it has real local projects to show.
export const towns = [
  { name: 'Bozeman', slug: 'bozeman' },
  { name: 'Belgrade', slug: 'belgrade' },
  { name: 'Livingston', slug: 'livingston' },
  { name: 'Big Sky' },
  { name: 'Manhattan' },
  { name: 'Three Forks' },
  { name: 'Four Corners' },
  { name: 'Gallatin Gateway' },
];

export const services = [
  {
    slug: 'trim-finish-carpentry',
    name: 'Trim & Finish Carpentry',
    short: 'Baseboard, door and window casing, sills, crown molding, wainscot and paneling, ceiling beams.',
  },
  {
    slug: 'door-installation',
    name: 'Door Installation',
    short: 'Interior prehung doors set plumb and square, barn doors, hardware installation.',
  },
  {
    slug: 'cabinet-installation',
    name: 'Cabinet Installation',
    short: 'Kitchen and bath cabinets, built-ins, closet and pantry shelving.',
  },
];

export const townHref = (t) => (t.slug ? `/trim-carpenter-${t.slug}-mt/` : null);

// Shared answers used on several pages.
export const commonFaqs = {
  hourly: { q: 'Do you bid jobs or work hourly?', a: 'Hourly. You pay for the time actually spent on your house: no padded bid, no surprise change orders. Call Dave for his current rate.' },
  materials: { q: 'Do you supply the materials?', a: 'No. Dave installs the trim, doors and cabinets the builder provides. You order the materials, he makes them look good.' },
  scope: { q: 'Do you do remodels or repairs?', a: 'No. Dave works on new builds and additions only.' },
  when: { q: 'When in the build should I schedule trim?', a: 'Once drywall is hung, taped and textured and the house is dried in. Call before then so Dave can get you on his calendar.' },
  phone: { q: "Why didn't Dave answer the phone?", a: `He's running a saw, or telling your framer a joke. Leave a message or text ${'406-210-3947'} and he'll call back.` },
};

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumbSchema = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: `${business.url}${c.path}`,
  })),
});
