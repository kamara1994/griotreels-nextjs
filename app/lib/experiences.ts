export const originals = [
  {
    slug: 'sacrifice', title: 'Sacrifice', image: '/experience/poster-sacrifice.webp',
    themes: 'Family · Migration · Legacy',
    description: 'Choices made for the people we love can shape the lives they lead and the stories they inherit.',
  },
  {
    slug: 'broken-vows', title: 'Broken Vows', image: '/experience/poster-vows.webp',
    themes: 'Love · Betrayal · Secrets',
    description: 'When a promise starts to unravel, everyone close to it has something to lose.',
  },
  {
    slug: 'ashes-to-grace', title: 'Ashes to Grace', image: '/experience/poster-grace.webp',
    themes: 'Faith · Redemption · Purpose',
    description: 'Stories about falling, rebuilding, and finding a way forward when everything feels lost.',
  },
] as const;

export const floorPlans = [
  {
    id: 'ground', name: 'Ground floor',
    description: 'From the public entrance, explore Kitchen, the cinema, and the side entrance to Sound Hall.',
    spaces: [
      { name: 'Kitchen atrium', image: '/flagship/arrival.webp', href: '/group/kitchen', action: 'Explore Kitchen' },
      { name: 'Cinema', image: '/group/cinema.webp', href: '/group/cinema', action: 'Explore Cinema' },
      { name: 'Sound Hall', image: '/flagship/sound-hall.webp', href: '/reserve?experience=sound-hall', action: 'Plan a concert' },
      { name: 'Private dining', image: '/flagship/private-dining.webp', href: '/reserve?experience=private-dining', action: 'Plan a private dinner' },
    ],
  },
  {
    id: 'production', name: 'Production floor',
    description: 'The staircase and lift connect the public atrium to the proposed studios and offices upstairs.',
    spaces: [
      { name: 'Music studio', image: '/group/music.webp', href: '/group/music#studio-services', action: 'Explore studio services' },
      { name: 'Live newsroom', image: '/group/live.webp', href: '/group/live#editorial', action: 'Explore the newsroom' },
    ],
  },
  {
    id: 'upper', name: 'Upper event floor',
    description: 'The Conference Hall and Presidential Suite are designed to support separate or combined events.',
    spaces: [
      { name: 'Conference Hall', image: '/flagship/conference.webp', href: '/reserve?experience=conference', action: 'Plan a conference' },
      { name: 'Presidential Suite', image: '/flagship/presidential.webp', href: '/reserve?experience=presidential', action: 'Plan a reception' },
    ],
  },
  {
    id: 'vvip', name: 'VVIP & rear arrival',
    description: 'The private arrival concept connects rear parking to top-floor hospitality through a hosted entrance and lift.',
    spaces: [
      { name: 'VVIP arrival and lounge', image: '/flagship/vvip.webp', href: '/reserve?experience=vvip', action: 'Explore the VVIP brief' },
      { name: 'Pool and terraces', image: '/flagship/rear-terrace.webp', href: '/#rear-view', action: 'See the terrace' },
    ],
  },
] as const;

export const programConcepts = [
  { title: 'Griot Nights', group: 'Film & dining', image: '/group/cinema.webp', link: '/group/cinema/screenings', action: 'Explore screenings',
    description: 'A screening, a filmmaker conversation, and a Sierra Leonean dinner. Designed for a future partner venue.' },
  { title: 'Griot Sessions', group: 'Music & Live', image: '/group/music.webp', link: '/plan?type=artist', action: 'Prepare an artist brief',
    description: 'One artist, one original song, and the story behind it. An original performance format in development.' },
  { title: 'Kitchen pop-ups', group: 'Food & culture', image: '/experience/dish-grill.webp', link: '/group/kitchen#signature-dishes', action: 'Explore the menu',
    description: 'Signature dishes and ice cream presented through proposed partner pop-ups.' },
] as const;
