import type { MetadataRoute } from 'next';
export default function manifest():MetadataRoute.Manifest{return {name:'Griot Reels',short_name:'Griot Reels',description:'Stories that stay.',start_url:'/',display:'browser',background_color:'#0b0a09',theme_color:'#0b0a09',icons:[{src:'/logo.png',sizes:'512x512',type:'image/png'}]};}
