import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ReleaseExplorer from '../components/ReleaseExplorer';
import { getPublicReleases } from '../lib/releases';

export default async function ReleasesPage({ searchParams }: { searchParams: Promise<{ series?: string }> }) {
  const releases = await getPublicReleases();
  const series = (await searchParams).series;
  return <div><Navbar /><main><ReleaseExplorer releases={releases} initialSeries={series} /></main><Footer /></div>;
}
