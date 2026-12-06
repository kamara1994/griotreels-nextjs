'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const cinemaAnchors = new Set(['#releases', '#series', '#makers', '#press']);

export default function LegacyCinemaLinks() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;
    if (cinemaAnchors.has(hash)) router.replace(`/group/cinema/films${hash}`);
  }, [router]);

  return null;
}
