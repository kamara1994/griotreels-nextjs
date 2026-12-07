import Image from 'next/image';
import Link from 'next/link';
import { originals } from '../lib/experiences';
import type { DivisionSlug } from './divisions';
import ListeningRoom from './ListeningRoom';
import styles from './landing.module.css';

const storyPath = '/group/live/stories/kitchen-door';

export default function WingOpening({ division }: { division: DivisionSlug }) {
  if (division === 'cinema') {
    const film = originals[0];
    return <header className={styles.film}>
      <div><span className={styles.label}>Griot Reels Cinema · Original series</span><h1>{film.title}</h1>
        <p>{film.description}</p><div className={styles.actions}><Link href={`/originals/${film.slug}`}>Explore the series ↗</Link><a href="#original-lineup">Browse the lineup ↓</a></div></div>
      <Image src={film.image} alt="Sacrifice concept artwork, a family at the Freetown waterfront" width={720} height={1080} sizes="(max-width: 650px) 90vw, 35vw" preload />
    </header>;
  }
  if (division === 'kitchen') return <header className={styles.table}>
    <Image src="/experience/dish-grill.webp" alt="Chargrilled chicken with tomato jollof rice and fried plantains" width={960} height={720} sizes="(max-width: 650px) 100vw, 58vw" preload />
    <div><span className={styles.label}>Griot Reels Kitchen · Signature plate</span><h1>Chicken<br />&amp; <em>jollof.</em></h1>
      <p>Char from the grill, rice tinted with tomato, and sweet plantains at the edge of the plate. A first taste of our Sierra Leonean menu.</p>
      <div className={styles.actions}><a href="#signature-dishes">Explore the menu ↓</a><Link href="/reserve?experience=dinner-film">Dinner &amp; a film ↗</Link></div></div>
  </header>;
  if (division === 'music') return <header className={styles.record} id="listening-room">
    <div><span className={styles.label}>Griot Reels Music · Listening room</span><h1>Terrace<br /><em>Study.</em></h1><p>An original electronic score sketch for the Center. A plucked melody circles a four-note bass line.</p>
      <ListeningRoom /><div className={styles.actions}><a href="#studio-services">Studio services ↓</a><Link href="/reserve?experience=artist">Artist enquiries ↗</Link></div></div>
    <figure><Image src="/group/music.webp" alt="Control room overlooking the planned recording studio" width={1600} height={900} sizes="(max-width: 650px) 100vw, 52vw" preload /></figure>
  </header>;
  return <header className={styles.news}><div className={styles.newsTop}><h1>Griot Reels <em>Live</em></h1><span>Culture &amp; design</span></div>
    <div className={styles.newsLead}><Image src="/flagship/arrival.webp" alt="The proposed Kitchen atrium, with the cinema beyond the dining tables" width={1600} height={900} sizes="(max-width: 650px) 100vw, 60vw" preload />
    <div><span className={styles.label}>Design essay</span><h2>Why the cinema starts at the kitchen door</h2><p>Inside the decision to put a Sierra Leonean dining room on the way to the box office.</p><div className={styles.actions}><Link href={storyPath}>Read the story ↗</Link></div></div></div>
  </header>;
}
