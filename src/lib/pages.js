// Copy for the service and town pages. Safe to edit by hand.
// Town pages: only add facts Dave has confirmed. Real local projects go in `projects` when we have them.

export const servicePages = {
  'trim-finish-carpentry': {
    title: 'Trim & Finish Carpentry in Bozeman, MT | Barks Woodworks',
    description: 'Interior trim and finish carpentry for new homes in Bozeman and the Gallatin Valley: base, casing, window trim, crown, wainscot and beams. 40+ years. Hourly.',
    h1: 'Trim & finish carpentry for new homes in Bozeman',
    lede: "Base, casing, window trim, crown and everything else that makes a new house look finished. Dave Barks has been running trim since the 1980s, most of it in high-end homes.",
    included: ['Baseboard & shoe molding', 'Door casing', 'Window casing, sills & aprons', 'Window jamb extensions', 'Crown molding', 'Wainscoting & paneling', 'Chair rail', 'Tongue & groove ceilings and walls', 'Boxed & ceiling beams', 'Stair skirts, treads & railings', 'Fireplace mantels & surrounds', 'Decorative columns'],
    body: [
      "Finish carpentry is where a new house stops looking like a job site. After drywall and texture, the trim carpenter sets the lines everyone will look at for the next 30 years: straight casing, tight miters, clean returns and base that sits flat on a floor that isn't.",
      "Dave works from your plans and finish schedule, paint-grade or stain-grade. He started out framing, so he knows what a wall that's a little out of plumb looks like and how to make the trim look right anyway, without a callback.",
    ],
    photo: 'trim',
    faqs: [
      { q: 'Paint-grade or stain-grade?', a: "Both. Stain-grade takes more care on joints and grain, and Dave's done plenty of it in high-end homes." },
      { q: 'How do you charge for trim work?', a: 'Hourly. You pay for the time actually spent on your house. Call Dave for his current rate.' },
    ],
  },
  'door-installation': {
    title: 'Interior Door Installation in Bozeman, MT | Barks Woodworks',
    description: 'Interior prehung doors, barn doors and hardware installed plumb and square on new homes in Bozeman, Belgrade and Livingston. Barks Woodworks, 40+ years.',
    h1: 'Interior door installation in Bozeman',
    lede: 'Prehung doors set plumb and square, so they swing right, latch right and stay that way. Barn doors and hardware too.',
    included: ['Interior prehung doors', 'Double and French doors', 'Pocket doors', 'Barn doors and track', 'Closet and bifold doors', 'Door hardware: knobs, levers, hinges', 'Door casing', 'Adjusting doors that rub or won\'t latch'],
    body: [
      "A door that's hung right is one nobody notices. Dave shims and sets every jamb so the reveal is even, the door doesn't swing on its own, and the latch catches the first time.",
      'On a new build he usually sets the doors and runs the casing in the same pass, which keeps the trim lines consistent from room to room and saves the builder a trip.',
    ],
    photo: 'kitchen',
    faqs: [
      { q: 'Do you install the hardware too?', a: 'Yes. Knobs, levers, hinges and barn door track can all be part of the job.' },
      { q: 'Can you fix doors that already rub or won\'t latch?', a: 'Usually, yes. Call Dave and describe what the door is doing.' },
    ],
  },
  'cabinet-installation': {
    title: 'Cabinet Installation in Bozeman, MT | Barks Woodworks',
    description: 'Kitchen and bath cabinet installation, built-ins and closet and pantry shelving for new homes in Bozeman and the Gallatin Valley. Barks Woodworks.',
    h1: 'Cabinet installation in Bozeman',
    lede: "Kitchen and bath cabinets set level, tight and ready for countertops, plus built-ins and closet and pantry shelving. Dave has built cabinets for homes and commercial spaces, so he knows them from the inside out.",
    included: ['Kitchen cabinets', 'Bathroom vanities', 'Built-ins & bookcases', 'Entertainment centers', 'Pantry shelving', 'Closet shelving & systems', 'Cedar closets', 'Fillers, scribe & crown on cabinets'],
    body: [
      "Countertop templaters notice a bad cabinet install before anyone else does. Dave sets boxes level and in plane, scribes fillers and end panels to the wall, and runs the crown and light rail so the kitchen looks built-in, not dropped in.",
      'He installs builder-supplied cabinets on new construction and can build out pantries, closets and built-ins to match the rest of the trim package.',
    ],
    photo: 'kitchen',
    faqs: [
      { q: 'Do you build cabinets or just install them?', a: "Mostly installs on new builds today, but Dave has built custom cabinets for homes and commercial spaces. Ask him about built-ins." },
      { q: 'Are the cabinets ready for countertops when you leave?', a: 'That\'s the goal: level, secured and ready for the templater.' },
    ],
  },
};

export const townPages = {
  bozeman: {
    name: 'Bozeman',
    title: 'Trim Carpenter in Bozeman, MT | Barks Woodworks',
    description: 'Trim carpentry, door installation and cabinet installs for builders on new homes in Bozeman, MT. Dave Barks, master carpenter, 40+ years. Hourly.',
    lede: "Bozeman is home base. Dave finishes new homes across town for builders and general contractors: doors, base, casing, window trim and cabinets.",
    body: [
      "With as many new homes as Bozeman has going up, builders need a finish carpenter who shows up when the drywall's done and doesn't need a babysitter. That's the job Dave does.",
      'He works hourly, from your plans and finish schedule, and hands the house off ready for paint.',
    ],
    nearby: ['belgrade', 'livingston'],
  },
  belgrade: {
    name: 'Belgrade',
    title: 'Trim Carpenter in Belgrade, MT | Barks Woodworks',
    description: 'Interior trim, door installation and cabinet installs for builders on new homes in Belgrade, MT. Barks Woodworks, 40+ years. Hourly.',
    lede: "Interior trim, door installation and cabinet installs for builders putting up new homes in Belgrade.",
    body: [
      "Belgrade is a short drive from Bozeman, so Dave is on site early. Usually before the coffee's ready, and he'll mention it.",
      "Same work as anywhere: doors set plumb, base and casing run tight, windows trimmed out and cabinets installed level. Billed hourly, from your plans and finish schedule.",
    ],
    nearby: ['bozeman', 'livingston'],
  },
  livingston: {
    name: 'Livingston',
    title: 'Trim Carpenter in Livingston, MT | Barks Woodworks',
    description: 'Trim and finish carpentry, doors and cabinet installs for builders on new homes in Livingston and Park County, MT. Barks Woodworks. Hourly.',
    lede: 'Finish carpentry for new homes in Livingston and Park County: doors, base, casing, window trim and cabinets.',
    body: [
      "Livingston is just over the pass from Bozeman, and Dave works there for builders who want the same finish quality as a Bozeman house.",
      'He works hourly, from your plans and finish schedule. Call ahead so he can line up your job with the rest of his calendar.',
    ],
    nearby: ['bozeman', 'belgrade'],
  },
};
