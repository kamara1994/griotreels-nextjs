import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { divisions } from '../group/divisions';
import VisionGallery from '../group/VisionGallery';
import { visionImages } from '../group/vision-assets';

export const metadata: Metadata = {
  title: 'Architectural Vision | Griot Reels Center',
  description: 'Explore the proposed Griot Reels Center: cinema, music, dining and live media.',
  alternates: { canonical: '/vision' },
};
export default function VisionPage() {
  const entries=divisions.map(division=>({ ...division, items: visionImages(division.slug) }));
  return <><Navbar /><main id="main-content" style={{background:'#10100f',color:'#f4efe6'}}>
    <header style={{padding:'clamp(36px,7vw,104px) 6%',maxWidth:1250,margin:'auto'}}>
      <p style={{color:'#c7ab79',letterSpacing:'.16em',textTransform:'uppercase',fontSize:'.75rem'}}>The proposed flagship · Sierra Leone</p>
      <h1 style={{font:'400 clamp(3rem,8vw,8rem)/.95 Georgia,serif',margin:'16px 0'}}>One destination.<br/>Four creative worlds.</h1>
      <p style={{maxWidth:'62ch',lineHeight:1.7,color:'#c4beb2'}}>A vision for African storytelling, original sound, dining and live entertainment. All architectural images are illustrative concepts for a proposed development.</p>
      <p><Link href="/plan?type=sponsor" style={{color:'#e1c693'}}>Explore sponsorship ↗</Link> &nbsp; · &nbsp; <Link href="/press" style={{color:'#e1c693'}}>Press &amp; partnerships ↗</Link></p>
      <nav aria-label="Explore divisions" style={{display:'flex',flexWrap:'wrap',gap:'16px',marginTop:28}}>{entries.map(e=><a key={e.slug} href={'#vision-'+e.slug} style={{color:'#f4efe6'}}>{e.name} ↓</a>)}</nav>
    </header>
    {entries.map(e=><div key={e.slug} id={'vision-'+e.slug}><VisionGallery name={e.name} items={e.items.length?e.items:[{src:'/flagship/wing-'+e.slug+'.webp',title:e.name+' wing',caption:e.description,width:1600,height:900}]} /><div style={{padding:'0 6% 32px'}}><Link href={'/group/'+e.slug} style={{color:'#e1c693'}}>Explore Griot Reels {e.name} ↗</Link></div></div>)}
  </main><Footer /></>;
}
