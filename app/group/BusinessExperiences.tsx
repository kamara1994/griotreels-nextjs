import Image from 'next/image';
import Link from 'next/link';
import { originals } from '../lib/experiences';
import { getPublicReleases } from '../lib/releases';
import styles from './experiences.module.css';

const food = [
  { slug: 'cassava', name: 'Cassava leaf stew', note: 'Finely ground cassava leaves simmered with smoked fish and served with steamed rice.' },
  { slug: 'grill', name: 'Chargrilled chicken & jollof', note: 'Charred chicken, tomato-seasoned rice, and sweet fried plantains.' },
  { slug: 'groundnut', name: 'Groundnut stew', note: 'Slow-cooked chicken in a rich peanut sauce, served over steamed rice.' },
] as const;

export async function CinemaExperience() {
  const releases = await getPublicReleases();
  return <div className={styles.cinema}>
    <section className={styles.section} id="original-lineup" aria-labelledby="lineup-title">
      <header className={styles.sectionHeader}>
        <div>
          <h2 id="lineup-title">{releases.length ? 'Available to watch' : 'Original series lineup'}</h2>
          <p>{releases.length ? 'Explore the approved Griot Reels catalogue.' : 'Series previews. Premiere dates are pending.'}</p>
        </div>
        <Link className={styles.secondary} href={releases.length ? '/releases' : '/originals'}>
          {releases.length ? 'All releases' : 'Explore the series'}
        </Link>
      </header>
      {releases.length ? <div className={styles.grid}>
        {releases.slice(0, 6).map((release) => <Link className={styles.card} key={release.slug} href={`/releases/${release.slug}`}>
          <Image src={release.thumbnailUrl} alt="" width={960} height={540} sizes="(max-width: 650px) 90vw, 30vw" />
          <div><h3>{release.title}</h3><p>{release.seriesTitle}</p><span>Watch details</span></div>
        </Link>)}
      </div> : <div className={styles.grid}>
        {originals.map((series) => <Link href={`/originals/${series.slug}`} className={`${styles.card} ${styles.poster}`} key={series.slug}>
          <Image src={series.image} alt="" width={720} height={1080} sizes="(max-width: 650px) 82vw, 28vw" />
          <div><h3>{series.title}</h3><p>{series.themes}</p><span>Explore the series</span></div>
        </Link>)}
      </div>}
    </section>
    <section className={styles.section} id="showtimes" aria-labelledby="showtimes-title">
      <header className={styles.sectionHeader}>
        <div><h2 id="showtimes-title">Movies & showtimes</h2><p>Public releases, original series, and private screenings.</p></div>
        <a className={styles.secondary} href="#original-lineup">Original lineup</a>
      </header>
      <div className={styles.notice}>
        <strong>Theater schedule</strong>
        <p>Showtimes and ticket sales will open when the venue schedules public screenings.</p>
        <Link href="/group/cinema/screenings">Screening information</Link>
      </div>
    </section>
    <section className={`${styles.section} ${styles.callout}`}>
      <div><h2>Private screenings</h2><p>Plan a premiere, a group screening, or a filmmaker conversation.</p></div>
      <Link className={styles.primary} href="/reserve?experience=cinema">Plan a screening</Link>
    </section>
  </div>;
}

export function KitchenMenu({ section = 'all' }: { section?: 'all' | 'food' | 'ice-cream' }) {
  return <div className={styles.kitchen}>
    {section !== 'ice-cream' && <section className={styles.section} id="signature-dishes" aria-labelledby="dish-title">
      <header className={styles.sectionHeader}>
        <div><h2 id="dish-title">Signature dishes</h2><p>A proposed menu rooted in Sierra Leone. Food photography is illustrative.</p></div>
        {section === 'all' && <Link className={styles.secondary} href="/group/kitchen/food">Explore the menu</Link>}
      </header>
      <div className={styles.grid}>
        {food.map((item) => <article className={styles.card} key={item.slug}>
          <Image src={`/experience/dish-${item.slug}.webp`} alt="" width={960} height={720} sizes="(max-width: 650px) 90vw, 30vw" />
          <div><h3>{item.name}</h3><p>{item.note}</p></div>
        </article>)}
      </div>
    </section>}
    {section !== 'food' && <section className={`${styles.section} ${styles.split}`} id="ice-cream-counter">
      <Image src="/experience/dish-icecream.webp" alt="Three scoops of mango, coconut, and soursop ice cream" width={960} height={720} sizes="(max-width: 750px) 90vw, 46vw" />
      <div><h2>Ice cream counter</h2><p>Mango, coconut, and soursop are the first flavors in the proposed menu.</p>
        {section === 'all' && <Link href="/group/kitchen/ice-cream" className={styles.secondary}>Explore ice cream</Link>}
      </div>
    </section>}
    {section === 'all' && <section className={`${styles.section} ${styles.split}`}>
      <Image src="/flagship/private-dining.webp" alt="A table for two behind a private sliding door" width={1600} height={900} sizes="(max-width: 750px) 90vw, 46vw" />
      <div><h2>Dinner for two</h2><p>A quiet table behind a patterned sliding door, with dinner and dessert before the film.</p>
      <Link className={styles.primary} href="/reserve?experience=private-dining">Plan a private dinner</Link></div>
    </section>}
  </div>;
}

const music = [
  ['Recording', 'Vocal sessions, instrumentalists, and small ensembles in a planned live room.', '/group/music/studio'],
  ['Production & mixing', 'Arrange tracks and shape the final mix from the studio control room.', '/group/music/studio#production-mixing'],
  ['Film scores', 'Develop original music for film, television, and other productions.', '/group/music/soundtracks'],
  ['Artist development', 'Explore the proposed label, from repertoire to release planning.', '/group/music/artists'],
] as const;

export function MusicExperience() {
  return <div className={styles.music}>
    <section className={`${styles.section} ${styles.split}`} id="studio-services">
      <div><h2>Studio services</h2><p>Explore the proposed recording studio and choose what you’d like to plan.</p>
        <ul className={styles.serviceList}>
          {music.map(([name, description, href]) => <li key={name}>
            <Link href={href}><strong>{name}</strong><span>{description}</span></Link>
          </li>)}
        </ul>
      </div>
      <Image src="/group/music.webp" alt="Concept of the recording and mixing studio" width={1600} height={900} sizes="(max-width: 750px) 90vw, 46vw" />
    </section>
    <section className={`${styles.section} ${styles.callout}`}>
      <div><h2>Plan a recording session</h2><p>Prepare a studio brief with your preferred date and group size.</p></div>
      <Link className={styles.primary} href="/plan?type=artist">Start a studio brief</Link>
    </section>
  </div>;
}

export function LiveExperience() {
  return <div className={styles.live}>
    <section className={`${styles.section} ${styles.split}`} id="editorial">
      <Image src="/group/live.webp" alt="Concept of an interview set at Griot Reels Live" width={1600} height={900} sizes="(max-width: 750px) 90vw, 55vw" />
      <div>
        <p className={styles.kicker}>From the newsroom</p>
        <h2>How Griot Reels plans to cover a premiere</h2>
        <p>Start with arrivals and cast interviews, follow the first screening, then stay for the conversation with the filmmakers.</p>
        <Link className={styles.secondary} href="/group/live/coverage">Explore live coverage</Link>
      </div>
    </section>
    <section className={styles.section} aria-labelledby="live-desk">
      <header className={styles.sectionHeader}><h2 id="live-desk">On the editorial desk</h2><Link className={styles.secondary} href="/whats-on">Explore upcoming formats</Link></header>
      <div className={styles.grid}>
        {[
          ['News', 'Film and music releases, festivals, and the people making the work.', '/group/live/news'],
          ['Interviews', 'Conversations with filmmakers, musicians, and other creatives.', '/group/live/interviews'],
          ['Live coverage', 'Premieres, red carpets, and on-location reporting.', '/group/live/coverage'],
        ].map(([title, deck, href]) => <Link className={styles.card} key={title} href={href}>
          <div><h3>{title}</h3><p>{deck}</p></div>
        </Link>)}
      </div>
    </section>
  </div>;
}
