import DivisionMenu from '../../group/DivisionMenu';
import groupStyles from '../../group/group.module.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import { getPublicCreator } from '../../lib/creators';

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const creator = await getPublicCreator((await params).slug); return creator ? { title: `${creator.name} | Griot Reels`, description: creator.biography } : { title: 'Creator not found | Griot Reels' }; }
export default async function CreatorPage({ params }: Props) { const creator = await getPublicCreator((await params).slug); if (!creator) notFound(); return <div><Navbar division="cinema" /><div className={groupStyles.contextMenu}><DivisionMenu division="cinema" current="creators" /></div><main id="main-content" className="creator-profile"><Link href="/creators">← ALL MAKERS</Link><div>{creator.imageUrl && <Image src={creator.imageUrl} alt="" width={900} height={1200} sizes="(max-width: 900px) 88vw, 43vw" />}</div><section><p className="eyebrow">{creator.role}</p><h1>{creator.name}</h1>{creator.location && <p className="creator-location">{creator.location}</p>}<p className="creator-bio">{creator.biography}</p>{creator.websiteUrl && <a href={creator.websiteUrl} target="_blank" rel="noreferrer">VISIT WEBSITE ↗</a>}</section></main><Footer /></div>; }
