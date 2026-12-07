import Image from 'next/image';
import Link from 'next/link';
import PremiumPage from '../../../../components/PremiumPage';
import styles from '../../../../premium.module.css';

export const metadata = { title: 'Why the cinema starts at the kitchen door | Griot Reels Live', alternates: { canonical: '/group/live/stories/kitchen-door' } };

export default function KitchenDoor() {
  return <PremiumPage title="Why the cinema starts at the kitchen door" intro="A design essay on the proposed Griot Reels Center.">
    <article className={styles.section} style={{maxWidth: 800}}>
      <Image src="/flagship/arrival.webp" alt="Architectural concept of the double-height restaurant entrance" width={1600} height={900} sizes="(max-width: 850px) 92vw, 800px" style={{width:'100%',height:'auto'}} />
      <p>Picture arriving for a screening early. The first thing you see is a table set for dinner. Someone at the next table is finishing a scoop of mango ice cream. You can already see the box office across the room, so there is time to sit down.</p>
      <p>That sequence is the starting point for the Center’s design. Kitchen would occupy the public entrance, with a clear path through the atrium for anyone heading straight to a film. A guest could come just for cassava leaf stew and rice. A cinema ticket would be a separate choice.</p>
      <h2>Two ways through the room</h2>
      <p>The shared tables belong in the busiest part of the atrium. Private dining rooms sit along its quieter edge. Sliding doors give two people a place to talk while the next audience makes its way to a screening. Upstairs, the recording studio and newsroom have their own working spaces.</p>
      <p>For all the space in the proposed building, its most important detail might be that sightline from a restaurant table to the box office. It is what lets a guest decide, halfway through dessert, to stay for another story.</p>
      <Link href="/group/live">Return to Griot Reels Live ↗</Link>
    </article>
  </PremiumPage>;
}
