import type { Metadata } from 'next';
import Link from 'next/link';
import PremiumPage from '../components/PremiumPage';
import Planner from './Planner';
import styles from '../premium.module.css';

export const metadata: Metadata = {
  title: 'Event & Partnership Planner | Griot Reels',
  alternates: { canonical: '/plan' },
};

export default async function Plan({ searchParams }: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { type } = await searchParams;
  const subject = type === 'artist' || type === 'sponsor' || type === 'venue' || type === 'franchise' ? type : 'event';
  return <PremiumPage title="Plan with Griot Reels"
    intro="Build a downloadable brief for an event, creative project, or partnership. The center is proposed and this planner saves your brief to your device.">
    <Planner key={subject} initial={subject} />
    <p className={styles.note}><Link href="/reserve">Planning for a single space? Open the booking planner.</Link></p>
  </PremiumPage>;
}
