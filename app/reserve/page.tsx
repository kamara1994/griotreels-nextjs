import type { Metadata } from 'next';
import Image from 'next/image';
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
      <div className={styles.reserveLayout}>
        <header>
          <h1>Reservations</h1>
          <p>{acceptingRequests
            ? 'Tell us what you’d like to plan. The team will contact you about availability.'
            : 'Griot Reels Center is a venue concept. Prepare and download your booking brief with a preferred date, party size, and space.'}</p>
          <figure className={styles.reserveImage}>
            <Image src="/flagship/private-dining.webp" width={960} height={540}
              sizes="(max-width: 800px) 90vw, 43vw" alt="Private dining room concept at Griot Reels Center" />
          </figure>
        </header>
        <ReservationForm experience={isExperience(experience) ? experience : undefined}
          acceptingRequests={acceptingRequests} />
      </div>
    </main>
    <Footer />
  </>;
}
