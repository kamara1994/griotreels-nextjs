import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LatestReleases from '../components/LatestReleases';
import { getPublicReleases } from '../lib/releases';

export default async function ReleasesPage() {
  const releases = await getPublicReleases();
  return <div><Navbar /><main><LatestReleases releases={releases} /></main><Footer /></div>;
}
