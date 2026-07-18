interface ReleaseCatalogBucket {
  put(key: string, value: string, options: { httpMetadata: { contentType: string; cacheControl: string } }): Promise<unknown>;
}
export interface Env { RELEASE_CATALOG:ReleaseCatalogBucket; CATALOG_SYNC_SECRET:string; }
function hex(bytes:ArrayBuffer):string{return Array.from(new Uint8Array(bytes),byte=>byte.toString(16).padStart(2,'0')).join('');}
function equal(left:string,right:string):boolean{if(left.length!==right.length)return false;let difference=0;for(let index=0;index<left.length;index+=1)difference|=left.charCodeAt(index)^right.charCodeAt(index);return difference===0;}
export default {async fetch(request:Request,env:Env):Promise<Response>{
  if(request.method!=='POST')return new Response('Not found',{status:404});
  const body=await request.text();
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(env.CATALOG_SYNC_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const expected=hex(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(body)));
  if(!equal(request.headers.get('x-griot-catalog-signature')??'',expected))return new Response('Unauthorized',{status:401});
  try{JSON.parse(body);}catch{return new Response('Invalid catalogue',{status:400});}
  await env.RELEASE_CATALOG.put('release-catalog.json',body,{httpMetadata:{contentType:'application/json',cacheControl:'public, max-age=300'}});
  return Response.json({status:'catalogue_written'});
}};
