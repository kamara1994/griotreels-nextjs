import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import { KitchenMenu } from '../../BusinessExperiences';
import DivisionMenu from '../../DivisionMenu';
import { divisions } from '../../divisions';
import styles from '../../group.module.css';

type Props = { params: Promise<{ division: string; tab: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return divisions.flatMap(({ slug, tabs }) =>
    tabs.filter((tab) => !('href' in tab)).map((tab) => ({ division: slug, tab: tab.slug }))
  );
}

async function resolveTab(params: Props['params']) {
  const route = await params;
  const division = divisions.find(({ slug }) => slug === route.division);
  const tab = division?.tabs.find(({ slug }) => slug === route.tab);
  if (!division || !tab || 'href' in tab) notFound();
  return { division, tab };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division, tab } = await resolveTab(params);
  return {
    title: `${tab.label} | Griot Reels ${division.name}`,
    description: tab.introduction,
    alternates: { canonical: `/group/${division.slug}/${tab.slug}` },
  };
}

export default async function DivisionTab({ params }: Props) {
  const { division, tab } = await resolveTab(params);
  const menu = division.slug === 'kitchen' && (tab.slug === 'food' || tab.slug === 'ice-cream') ? tab.slug : undefined;
  return <>
    <Navbar division={division.slug} />
    <main id="main-content" className={styles.microsite} data-division={division.slug}>
      <div className={styles.micrositeNav}>
        <p>Griot Reels {division.name}</p>
        <DivisionMenu division={division.slug} current={tab.slug} />
      </div>
      <div className={styles.folio}>
        <header className={styles.intro}>
          <h1>{tab.label}</h1>
          <p>{tab.introduction}</p>
          {'action' in tab && <Link className={styles.action} href={tab.action.href}>{tab.action.label}</Link>}
        </header>
        {division.slug === 'live' && tab.slug === 'news' && <Link className={styles.action} href="/group/live/stories/kitchen-door">Read our design essay ↗</Link>}
        {!menu && <section aria-label={`About ${tab.label}`} className={`${styles.details} ${styles.tabDetails}`}>
          {tab.details.map(([name, description]) => (
            <article key={name} id={name === 'Production & mixing' ? 'production-mixing' : undefined}>
              <h2>{name}</h2>
              <p>{description}</p>
            </article>
          ))}
        </section>}
      </div>
      {menu && <KitchenMenu section={menu} />}
    </main>
    <Footer />
  </>;
}
