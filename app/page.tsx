import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Series from './components/Series';
import ApiFlow from './components/ApiFlow';
import Privacy from './components/Privacy';
import Stats from './components/Stats';
import LogoCta from './components/LogoCta';
import Footer from './components/Footer';
import HomeEffects from './components/HomeEffects';
import LatestReleases from './components/LatestReleases';
import FeaturedRelease from './components/FeaturedRelease';
import MakersCircle from './components/MakersCircle';
import PressRoom from './components/PressRoom';
import Questions from './components/Questions';
import { getPublicReleases } from './lib/releases';

export default async function Home() {
  const releases = await getPublicReleases();
  return <div id="page-wrapper">
    <HomeEffects />
    <Navbar />
    <main>
      <Hero />
      <FeaturedRelease release={releases[0]} />
      <LatestReleases releases={releases} />
      <Series />
      <MakersCircle />
      <ApiFlow />
      <Privacy />
      <Stats />
      <Questions />
      <PressRoom />
      <LogoCta />
      <Footer />
    </main>
  </div>;
}
