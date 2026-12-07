import { divisions, type DivisionSlug } from '../group/divisions';
import { originals } from '../lib/experiences';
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
  { title: 'What’s on', href: '/whats-on', group: 'Programming', keywords: 'events calendar Griot Nights Griot Sessions programming' },
  { title: 'Venue tour', href: '/visit', group: 'Griot Reels Center', keywords: 'building venue event rooms terraces spaces' },
  { title: 'Plan a visit', href: '/reserve', group: 'Reservations', keywords: 'reserve booking dates party guest' },
];

export const directory: Destination[] = [
  ...quickDestinations,
  { title: 'Why the cinema starts at the kitchen door', href: '/group/live/stories/kitchen-door', group: 'Griot Reels Live', keywords: 'design essay culture story newsroom' },
  { title: 'Terrace Study', href: '/group/music#listening-room', group: 'Griot Reels Music', keywords: 'play listen instrumental score' },
  { title: 'Press & partnerships', href: '/press', group: 'Griot Reels Center', keywords: 'brand assets images media sponsor' },
  { title: 'Event & partnership planner', href: '/plan', group: 'Planning',
    keywords: 'sponsor partner franchise artist multiple rooms host venue catering' },
  ...originals.map((story) => ({ title: story.title, href: `/originals/${story.slug}`, group: 'Original series', keywords: story.themes })),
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
