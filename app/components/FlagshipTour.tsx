'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../home.module.css';

const filters = ['All spaces', 'Dining', 'Film & music', 'Private events'] as const;
type Filter = (typeof filters)[number];

const spaces = [
  {
    id: 'arrival',
    categories: ['Dining', 'Film & music'],
    experience: 'cinema',
    title: 'Kitchen & cinema entrance',
    alt: 'Open restaurant atrium with an ice cream counter, a staircase, and cinema tickets at the far end',
    description: 'The public entrance opens into a double-height Sierra Leonean restaurant and ice cream counter. A clear center walkway leads to the cinema box office, with a staircase and elevator serving the Music studio, Live newsroom, and offices upstairs.',
  },
  {
    id: 'private-dining',
    categories: ['Dining', 'Private events'],
    experience: 'private-dining',
    title: 'Private date rooms',
    alt: 'An intimate table for two behind a patterned sliding door',
    description: 'Enclosed dining rooms for two sit along the quieter edge of Kitchen. The concept pairs a private dinner and dessert with the option of a screening afterward.',
  },
  {
    id: 'sound-hall',
    categories: ['Film & music', 'Private events'],
    experience: 'sound-hall',
    title: 'Sound Hall',
    alt: 'A live band onstage in a concert hall with a standing audience and balcony seating',
    description: 'A separate ground-floor venue for concerts, DJ nights, album launches, and private parties. The design includes a stage, open dance floor, balcony booths, and its own entrance.',
  },
  {
    id: 'conference',
    categories: ['Private events'],
    experience: 'conference',
    title: 'Conference Hall',
    alt: 'A speaker addressing a seated audience in a conference hall overlooking the coast',
    description: 'An upper-level event hall with flexible seating and a stage for keynotes, panels, award nights, and corporate dinners. Kitchen can cater events and Live can handle event production.',
  },
  {
    id: 'presidential',
    categories: ['Private events'],
    experience: 'presidential',
    title: 'Presidential Suite',
    alt: 'An executive meeting table and a private reception lounge with a coastal view',
    description: 'A private reception lounge and executive dining room beside the Conference Hall, with a discreet route to the stage for speakers and guests.',
  },
  {
    id: 'vvip',
    categories: ['Dining', 'Private events'],
    experience: 'vvip',
    title: 'Top-floor VVIP lounge',
    alt: 'A concierge at a covered rear arrival and a private skyline lounge upstairs',
    description: 'The reservation concept includes rear parking instructions, a covered walkway, a waiting concierge, and a dedicated elevator to the top-floor lounge and private dining suites.',
  },
] as const;

export default function FlagshipTour() {
  const [selected, setSelected] = useState<Filter>('All spaces');
  const visible = selected === 'All spaces' ? spaces : spaces.filter(({ categories }) =>
    categories.some((category) => category === selected));

  return (
    <section id="flagship" className={styles.tour} aria-labelledby="flagship-title">
      <header>
        <h2 id="flagship-title">Inside the flagship</h2>
        <p>Concept renderings of the spaces planned for Griot Reels Center.</p>
      </header>
      <div className={styles.filterBar} role="group" aria-label="Filter venues">
        {filters.map((filter) => (
          <button key={filter} type="button" aria-pressed={selected === filter}
            aria-controls="flagship-spaces" onClick={() => setSelected(filter)}>{filter}</button>
        ))}
      </div>
      <p className={styles.srOnly} role="status">{visible.length} spaces shown</p>
      <div id="flagship-spaces" className={`${styles.spaces} ${selected === 'All spaces' ? '' : styles.filteredSpaces}`}>
        {visible.map((space) => (
          <article key={space.id}>
            <div className={styles.spaceImage}>
              <Image src={`/flagship/${space.id}.webp`} alt={space.alt} fill
                sizes="(max-width: 700px) 90vw, (max-width: 950px) 45vw, (max-width: 1500px) 46vw, 640px" />
            </div>
            <div className={styles.spaceCopy}>
              <h3>{space.title}</h3>
              <p>{space.description}</p>
              <Link href={`/reserve?experience=${space.experience}`}>Plan a booking<span className={styles.srOnly}> for {space.title}</span></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
