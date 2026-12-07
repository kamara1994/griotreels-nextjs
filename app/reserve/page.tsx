import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ReservationForm from './ReservationForm';
import { isExperience, reservationOptions, reservationProvider, type Experience } from './options';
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
  const openExperiences = (Object.keys(reservationOptions) as Experience[]).filter(key => reservationProvider(key));
  const initialExperience = isExperience(experience) ? experience : undefined;

  return <>
    <Navbar />
    <main id="main-content" className={styles.reservation}>
      <header className={styles.reserveHeading}>
        <h1>Plan your visit</h1>
        <p>Choose an experience at the proposed Center. Save a personal itinerary or register your interest where the team is accepting enquiries.</p>
      </header>
      <ReservationForm key={initialExperience ?? 'unselected'} experience={initialExperience}
        openExperiences={openExperiences} />
    </main>
    <Footer />
  </>;
}
