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
import { getPublicReleases } from './lib/releases';

export default async function Home() {
  const releases = await getPublicReleases();
  return <div id="page-wrapper">
    <HomeEffects />
    <Navbar />
    <main style={{ position: 'relative', zIndex: 1, overflow: 'hidden' }}>
      <Hero />
      <LatestReleases releases={releases} />
      <Series />
      <ApiFlow />
      <Privacy />
      <Stats />
      <LogoCta />
      <Footer />
    </main>
  </div>;
}
