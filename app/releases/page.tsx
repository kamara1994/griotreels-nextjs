import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ReleaseExplorer from '../components/ReleaseExplorer';
import { getPublicReleases } from '../lib/releases';

export default async function ReleasesPage() {
  const releases = await getPublicReleases();
  return <div><Navbar /><main><ReleaseExplorer releases={releases} /></main><Footer /></div>;
}
