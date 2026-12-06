export const divisions = [
  {
    slug: 'cinema',
    name: 'Cinema',
    category: 'Film & exhibition',
    headline: 'Stories made for the big screen.',
    description: 'Original film, curated screenings, and premieres from Africa and its diaspora.',
    imageAlt: 'Concept of a cinema auditorium with burgundy seating and the Freetown coast on screen',
    tabs: [
      { slug: 'films', label: 'Original Series', href: '/group/cinema/films' },
      { slug: 'releases', label: 'Releases', href: '/releases' },
      { slug: 'screenings', label: 'Screenings', introduction: 'A planned program for audiences to experience Griot Reels together.', details: [['Premieres', 'First looks at Griot Reels originals, with room for conversations with the people who made them.'], ['Group screenings', 'A concept for schools, cultural organizations, and private groups to watch curated African and diaspora films.']] },
      { slug: 'creators', label: 'Creators', href: '/creators' },
    ],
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
    tabs: [
      { slug: 'studio', label: 'Studio', introduction: 'A professional studio concept for independent artists, signed acts, and production clients.', details: [['Recording', 'A live room for vocal sessions, instrumentalists, and small ensembles.'], ['Production & mixing', 'A dedicated control room for producing records, arranging sessions, and mixing releases.']] },
      { slug: 'artists', label: 'Artists', introduction: 'The planned label will develop and release original music by African and diaspora artists.', details: [['Artist development', 'The label concept includes repertoire development, studio access, and release planning.'], ['Artist roster', 'Artist announcements will appear here when they are ready for release.']] },
      { slug: 'soundtracks', label: 'Soundtracks', introduction: 'Original music for film, series, and other productions.', details: [['Scoring', 'The concept brings composers, performers, and filmmakers together from the first cut through the final mix.'], ['Music licensing', 'This section will showcase music available to license as the catalogue develops.']] },
    ],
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
    tabs: [
      { slug: 'food', label: 'Food', introduction: 'A preview of the Sierra Leonean-led menu concept.', details: [['From the kitchen', 'Menu ideas include cassava leaf stew over rice and grilled chicken with sides.'], ['Dining in', 'The concept pairs an everyday menu with space for families, groups, and celebrations.']] },
      { slug: 'ice-cream', label: 'Ice Cream', introduction: 'A dedicated dessert counter for a quick scoop or a finish to dinner.', details: [['Signature flavor ideas', 'Mango, coconut, and soursop are among the flavors being considered.'], ['Serving formats', 'Cones and cups suit the counter, with take-home pints a possible later addition.']] },
      { slug: 'private-dining', label: 'Private Dining', introduction: 'An intimate dining concept for dates and special occasions.', details: [['Rooms for two', 'The concept includes individually enclosed dining rooms with table service.'], ['Dinner packages', 'A proposed package brings dinner and signature dessert together, with a film option where screenings are available.']] },
    ],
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
    tabs: [
      { slug: 'news', label: 'News', introduction: 'News and release updates from African and diaspora entertainment.', details: [['Film & music', 'Planned coverage includes releases, festivals, and the people making the work.'], ['Latest updates', 'New articles will appear here when the editorial desk begins publishing.']] },
      { slug: 'interviews', label: 'Interviews', introduction: 'Original conversations with filmmakers, musicians, and other creatives.', details: [['Artist conversations', 'The format gives guests time to talk about their craft, influences, and latest projects.'], ['Behind the scenes', 'Planned features follow how films, records, and performances come together.']] },
      { slug: 'coverage', label: 'Live Coverage', introduction: 'A home for event coverage, premiere interviews, and live reports.', details: [['On location', 'The concept includes red-carpet interviews, event highlights, and conversations from the venue.'], ['Current channel', 'Follow the existing Griot Reels TikTok channel for available updates.']], action: { label: 'Follow Griot Reels on TikTok', href: 'https://tiktok.com/@GriotReels' } },
    ],
    features: [
      ['News & interviews', 'Conversations with artists and filmmakers and coverage of the people shaping entertainment.'],
      ['Premiere coverage', 'Red-carpet interviews and behind-the-scenes stories from screenings, concerts, and releases.'],
      ['What to watch', 'A planned guide to film releases, music, and events across Africa and its diaspora.'],
    ],
    action: { label: 'Follow Griot Reels on TikTok', href: 'https://tiktok.com/@GriotReels' },
  },
] as const;

export const divisionImage = (slug: string) => `/group/${slug}.webp`;

export type DivisionSlug = typeof divisions[number]['slug'];
