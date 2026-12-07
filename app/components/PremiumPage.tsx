import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import styles from '../premium.module.css';

export default function PremiumPage({ title, intro, children }: {
  title: string; intro: string; children: ReactNode;
}) {
  return <>
    <Navbar />
    <main id="main-content" className={styles.page}>
      <header className={styles.heading}><h1>{title}</h1><p>{intro}</p></header>
      {children}
    </main>
    <Footer />
  </>;
}
