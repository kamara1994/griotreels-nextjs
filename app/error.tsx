'use client';
export default function Error({reset}:{reset:()=>void}){return <main className="catalogue-shell"><p className="eyebrow">TEMPORARILY UNAVAILABLE</p><h1>The archive needs a moment.</h1><button onClick={reset}>TRY AGAIN</button></main>;}
