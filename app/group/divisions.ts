export const divisions = [
  {
    slug: 'cinema',
    name: 'Cinema',
    category: 'Film & exhibition',
    headline: 'Stories made for the big screen.',
    description: 'Original film, curated screenings, and premieres from Africa and its diaspora.',
    imageAlt: 'Concept of a cinema auditorium with burgundy seating and the Freetown coast on screen',
    features: [
      ['Original releases', 'Discover the serialized films and stories already featured in the public Griot Reels catalogue.'],
      ['Curated screenings', 'A venue concept for African and diaspora films, filmmaker conversations, and premiere nights.'],
      ['Private screenings', 'A proposed format for group screenings and special occasions.'],
    ],
    action: { label: 'Browse public releases', href: '/releases' },
  },
  {
    slug: 'music',
    name: 'Music',
    category: 'Recording & artist development',
    headline: 'A home for original sound.',
    description: 'A proposed record label and recording studio for artists, original recordings, and film soundtracks.',
    imageAlt: 'Concept of a recording studio with performers beyond the control room glass',
    features: [
      ['Recording studio', 'A planned space for recording, production, and mixing for independent artists and outside clients.'],
      ['Artist development', 'A label concept focused on developing artists and bringing original music to wider audiences.'],
      ['Music for picture', 'Original scores and recordings for films, series, and other productions.'],
    ],
    action: null,
  },
  {
    slug: 'kitchen',
    name: 'Kitchen',
    category: 'Dining & ice cream',
    headline: 'A table with roots.',
    description: 'A Sierra Leonean-led dining concept with signature ice cream, relaxed everyday meals, and private dining.',
    imageAlt: 'Concept of a full-service dining hall with an open kitchen and a glass ice cream counter',
    features: [
      ['Sierra Leonean cooking', 'A menu concept built around dishes such as cassava leaf stew, rice, and grilled chicken.'],
      ['Signature ice cream', 'A dedicated counter for dessert, with potential flavors including mango, coconut, and soursop.'],
      ['Private dining', 'Reservable rooms for dates and celebrations are part of the restaurant concept.'],
    ],
    action: null,
  },
  {
    slug: 'live',
    name: 'Live',
    category: 'Entertainment news & culture',
    headline: 'Closer to the story.',
    description: 'An editorial concept for African and diaspora entertainment news, interviews, and live coverage.',
    imageAlt: 'Concept of an interview set with broadcast cameras and a working newsroom behind glass',
    features: [
      ['News & interviews', 'Conversations with artists and filmmakers and coverage of the people shaping entertainment.'],
      ['Premiere coverage', 'Red-carpet interviews and behind-the-scenes stories from screenings, concerts, and releases.'],
      ['What to watch', 'A planned guide to film releases, music, and events across Africa and its diaspora.'],
    ],
    action: { label: 'Follow Griot Reels on TikTok', href: 'https://tiktok.com/@GriotReels' },
  },
] as const;

export const divisionImage = (slug: string) => `/group/${slug}.webp`;
