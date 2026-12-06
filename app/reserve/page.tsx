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
  const initialExperience = isExperience(experience) ? experience : undefined;

  return <>
    <Navbar />
    <main id="main-content" className={styles.reservation}>
      <header className={styles.reserveHeading}>
        <h1>{acceptingRequests ? 'Reservations' : 'Plan a booking'}</h1>
        <p>{acceptingRequests
          ? 'Send your preferred date and party size. The team will contact you about availability.'
          : 'Bookings for the proposed venue are currently closed. Use this planner to download a brief for your preferred space and date.'}</p>
      </header>
      <ReservationForm key={initialExperience ?? 'unselected'} experience={initialExperience}
        acceptingRequests={acceptingRequests} />
    </main>
    <Footer />
  </>;
}
