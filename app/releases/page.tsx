import DivisionMenu from '../group/DivisionMenu';
import groupStyles from '../group/group.module.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ReleaseExplorer from '../components/ReleaseExplorer';
import { getPublicReleases } from '../lib/releases';

export default async function ReleasesPage({ searchParams }: { searchParams: Promise<{ series?: string }> }) {
  const releases = await getPublicReleases();
  const series = (await searchParams).series;
  return <div><Navbar division="cinema" /><div className={groupStyles.contextMenu}><DivisionMenu division="cinema" current="releases" /></div><main id="main-content"><ReleaseExplorer releases={releases} initialSeries={series} /></main><Footer /></div>;
}
