import DivisionMenu from '../group/DivisionMenu';
import groupStyles from '../group/group.module.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { getPublicCreators } from '../lib/creators';

export default async function CreatorsPage() {
  const creators = await getPublicCreators();
  return <div><Navbar division="cinema" /><div className={groupStyles.contextMenu}><DivisionMenu division="cinema" current="creators" /></div><main id="main-content" className="creator-page"><section className="creator-intro"><p className="eyebrow">THE PEOPLE BEHIND THE STORIES</p><h1>Meet the<br />makers.</h1><p>Writers, directors, musicians, and collaborators shaping the worlds of Griot Reels.</p></section>{creators.length === 0 ? <section className="creator-empty"><p>Creator profiles will appear here when they are approved for publication.</p></section> : <section className="creator-grid">{creators.map((creator) => <Link href={`/creators/${creator.slug}`} key={creator.slug}><div>{creator.imageUrl && <Image src={creator.imageUrl} alt="" width={900} height={1200} sizes="(max-width: 600px) 88vw, (max-width: 900px) 43vw, 28vw" />}</div><p>{creator.role}</p><h2>{creator.name}</h2><span>VIEW PROFILE ↗</span></Link>)}</section>}</main><Footer /></div>;
}
