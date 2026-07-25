interface ReleaseCatalogBucket {
  put(key: string, value: string, options: { httpMetadata: { contentType: string; cacheControl: string } }): Promise<unknown>;
}
export interface Env { RELEASE_CATALOG:ReleaseCatalogBucket; CATALOG_SYNC_SECRET:string; }
function hex(bytes:ArrayBuffer):string{return Array.from(new Uint8Array(bytes),byte=>byte.toString(16).padStart(2,'0')).join('');}
function equal(left:string,right:string):boolean{if(left.length!==right.length)return false;let difference=0;for(let index=0;index<left.length;index+=1)difference|=left.charCodeAt(index)^right.charCodeAt(index);return difference===0;}
function validCatalogue(value:unknown):boolean{if(!value||typeof value!=='object'||!Array.isArray((value as {releases?:unknown}).releases))return false;const releases=(value as {releases:unknown[]}).releases;if(releases.length>500)return false;return releases.every(item=>{if(!item||typeof item!=='object')return false;const release=item as Record<string,unknown>;return ['slug','title','thumbnailUrl','videoUrl','publishedAt'].every(key=>typeof release[key]==='string'&&String(release[key]).length>0)&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(release.slug));});}
function validCreators(value:unknown):boolean{if(!value||typeof value!=='object'||!Array.isArray((value as {creators?:unknown}).creators))return false;const creators=(value as {creators:unknown[]}).creators;if(creators.length>500)return false;return creators.every(item=>{if(!item||typeof item!=='object')return false;const creator=item as Record<string,unknown>;return ['slug','name','role','biography'].every(key=>typeof creator[key]==='string'&&String(creator[key]).length>0)&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(creator.slug));});}
export default {async fetch(request:Request,env:Env):Promise<Response>{
  if(request.method!=='POST'||!['/','/release-catalog','/creator-catalog'].includes(new URL(request.url).pathname))return new Response('Not found',{status:404});
  if(Number(request.headers.get('content-length')??0)>1_000_000)return new Response('Payload too large',{status:413});
  const body=await request.text();
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(env.CATALOG_SYNC_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const expected=hex(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(body)));
  if(!equal(request.headers.get('x-griot-catalog-signature')??'',expected))return new Response('Unauthorized',{status:401});
  let catalogue:unknown;try{catalogue=JSON.parse(body);}catch{return new Response('Invalid catalogue',{status:400});}
  const creatorCatalogue=new URL(request.url).pathname==='/creator-catalog';
  if(creatorCatalogue?!validCreators(catalogue):!validCatalogue(catalogue))return new Response('Invalid catalogue',{status:400});
  await env.RELEASE_CATALOG.put(creatorCatalogue?'creator-catalog.json':'release-catalog.json',body,{httpMetadata:{contentType:'application/json',cacheControl:'public, max-age=300, stale-while-revalidate=86400'}});
  return Response.json({status:'catalogue_written'});
}};
