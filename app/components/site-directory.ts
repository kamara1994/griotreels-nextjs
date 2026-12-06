import { divisions, type DivisionSlug } from '../group/divisions';
import { reservationOptions } from '../reserve/options';

type Destination = { title: string; href: string; group: string; keywords?: string };

export const businessHighlights = {
  cinema: { title: 'Find a film', href: '/group/cinema#original-lineup', image: '/experience/poster-sacrifice.webp',
    description: 'Original series, releases, and screenings.', keywords: 'sacrifice broken vows ashes to grace movies posters tickets' },
  kitchen: { title: 'Explore the menu', href: '/group/kitchen#signature-dishes', image: '/experience/dish-grill.webp',
    description: 'Signature dishes, ice cream, and private dining.', keywords: 'cassava groundnut jollof rice chicken restaurant dishes food' },
  music: { title: 'Explore the studio', href: '/group/music#studio-services', image: '/group/music.webp',
    description: 'Recording, production, and artist development.', keywords: 'artists label studio audio mix recording production soundtrack' },
  live: { title: 'Visit the newsroom', href: '/group/live#editorial', image: '/group/live.webp',
    description: 'Entertainment news, interviews, and coverage.', keywords: 'broadcast live stream premiere editorial media interview' },
} satisfies Record<DivisionSlug, Omit<Destination, 'group'> & { image: string; description: string }>;

export const quickDestinations: Destination[] = [
  ...divisions.map(({ name, slug }) => ({ title: name, href: `/group/${slug}`, group: 'Businesses' })),
  { title: 'Venue tour', href: '/#flagship', group: 'Griot Reels Center', keywords: 'building venue event rooms terraces spaces' },
  { title: 'Plan a booking', href: '/reserve', group: 'Reservations', keywords: 'reserve booking dates party guest' },
];

export const directory: Destination[] = [
  ...quickDestinations,
  { title: 'Rear terrace', href: '/#rear-view', group: 'Griot Reels Center', keywords: 'back exterior pool spa pergola fire pit' },
  ...divisions.flatMap(({ slug, name, tabs }) => [
    { ...businessHighlights[slug], group: name },
    ...tabs.map((tab) => ({
      title: tab.label,
      href: 'href' in tab ? tab.href : `/group/${slug}/${tab.slug}`,
      group: name,
    })),
  ]),
  ...Object.entries(reservationOptions).map(([key, title]) => ({
    title, href: `/reserve?experience=${key}`, group: 'Booking brief', keywords: 'reserve plan booking rental room',
  })),
];

export function findDestinations(query: string): Destination[] {
  const tokens = query.toLowerCase().match(/[\p{L}\p{N}]+/gu);
  if (!tokens) return quickDestinations;
  return directory.filter(({ title, group, keywords }) => {
    const text = `${title} ${group} ${keywords ?? ''}`.toLowerCase();
    return tokens.every((token) => text.includes(token));
  }).slice(0, 12);
}
