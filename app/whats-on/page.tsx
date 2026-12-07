import type { Metadata } from 'next';
import PremiumPage from '../components/PremiumPage';
import Program from './Program';
import { getPublicReleases } from '../lib/releases';

export const metadata: Metadata = {
  title: 'What’s On | Griot Reels',
  alternates: { canonical: '/whats-on' },
};

export default async function WhatsOn() {
  const releases = await getPublicReleases();
  return <PremiumPage title="What’s on" intro="Find published Griot Reels releases and explore the programs in development.">
    <Program releases={releases.map(({ slug, title, seriesTitle, publishedAt, thumbnailUrl }) =>
      ({ slug, title, seriesTitle, publishedAt, thumbnailUrl }))} />
  </PremiumPage>;
}
