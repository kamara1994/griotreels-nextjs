'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { floorPlans } from '../lib/experiences';
import styles from '../premium.module.css';

export default function FloorTour() {
  const [floor, setFloor] = useState(0);
  const plan = floorPlans[floor];

  return <section aria-labelledby="floor-heading" className={styles.section}>
    <h2 id="floor-heading">Explore by floor</h2>
    <div className={styles.controls} aria-label="Choose a floor" role="group">
      {floorPlans.map(({ id, name }, index) => <button key={id} type="button" onClick={() => setFloor(index)}
        aria-controls="floor-spaces" aria-pressed={floor === index}>{name}</button>)}
    </div>
    <p className={styles.note} role="status">{plan.description}</p>
    <div className={styles.cardGrid} id="floor-spaces">
      {plan.spaces.map((space) => <article className={styles.card} key={space.name}>
        <Image src={space.image} alt="" width={960} height={540} sizes="(max-width: 680px) 90vw, 42vw" />
        <div><h3>{space.name}</h3><Link href={space.href}>{space.action}</Link></div>
      </article>)}
    </div>
  </section>;
}
