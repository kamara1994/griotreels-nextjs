import type { Metadata } from 'next';
import DivisionMenu from '../../DivisionMenu';
import styles from '../../group.module.css';
import Navbar from '../../../components/Navbar';
import Hero from '../../../components/Hero';
import Series from '../../../components/Series';
import ApiFlow from '../../../components/ApiFlow';
import Privacy from '../../../components/Privacy';
import Stats from '../../../components/Stats';
import LogoCta from '../../../components/LogoCta';
import Footer from '../../../components/Footer';
import HomeEffects from '../../../components/HomeEffects';
import LatestReleases from '../../../components/LatestReleases';
import FeaturedRelease from '../../../components/FeaturedRelease';
import MakersCircle from '../../../components/MakersCircle';
import PressRoom from '../../../components/PressRoom';
import Questions from '../../../components/Questions';
import Premiere from '../../../components/Premiere';
import WatchCollections from '../../../components/WatchCollections';
import Waitlist from '../../../components/Waitlist';
import { getPublicReleases } from '../../../lib/releases';

export const metadata: Metadata = {
  title: 'Original Series | Griot Reels Cinema',
  alternates: { canonical: '/group/cinema/films' },
};

export default async function Films() {
  const releases = await getPublicReleases();
  return <div id="page-wrapper">
    <HomeEffects />
    <Navbar division="cinema" />
    <main id="main-content">
      <div className={styles.contextMenu}><DivisionMenu division="cinema" current="films" /></div>
      <Hero />
      <Premiere />
      <FeaturedRelease release={releases[0]} />
      <LatestReleases releases={releases} />
      <WatchCollections releases={releases} />
      <Series />
      <MakersCircle />
      <ApiFlow />
      <Privacy />
      <Stats />
      <Questions />
      <PressRoom />
      <Waitlist />
      <LogoCta />
      <Footer />
    </main>
  </div>;
}
