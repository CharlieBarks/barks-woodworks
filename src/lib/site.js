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
  hours: 'Mo-Sa 08:00-17:00',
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
