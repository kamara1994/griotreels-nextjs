import Link from 'next/link';
import { divisions, type DivisionSlug } from './divisions';
import styles from './group.module.css';

export default function DivisionMenu({ division, current }: { division: DivisionSlug; current: string }) {
  const entry = divisions.find(({ slug }) => slug === division);
  if (!entry) return null;

  return (
    <nav className={`${styles.subnav}`} aria-label={`Griot Reels ${entry.name} menu`}>
      <Link href={`/group/${division}`} aria-current={current === 'overview' ? 'page' : undefined}>Overview</Link>
      {entry.tabs.map((tab) => (
        <Link key={tab.slug} href={'href' in tab ? tab.href : `/group/${division}/${tab.slug}`}
          aria-current={current === tab.slug ? 'page' : undefined}>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
