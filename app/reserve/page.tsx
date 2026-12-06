import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ReservationForm from './ReservationForm';
import { isExperience, reservationProvider } from './options';
import styles from '../home.module.css';

export const metadata: Metadata = {
  title: 'Reservations | Griot Reels Center',
  description: 'Plan a private dining, screening, studio, or event request at Griot Reels Center.',
  robots: { index: false },
};

export default async function ReservePage({ searchParams }: {
  searchParams: Promise<{ experience?: string | string[] }>;
}) {
  const { experience } = await searchParams;
  const acceptingRequests = Boolean(reservationProvider());

  return <>
    <Navbar />
    <main id="main-content" className={styles.reservation}>
      <header>
        <h1>Reservations</h1>
        <p>{acceptingRequests
          ? 'Tell us what you’d like to plan. The team will contact you about availability.'
          : 'Griot Reels Center is a venue concept. You can prepare and download a booking brief for the spaces below.'}</p>
      </header>
      <ReservationForm experience={isExperience(experience) ? experience : undefined}
        acceptingRequests={acceptingRequests} />
    </main>
    <Footer />
  </>;
}
