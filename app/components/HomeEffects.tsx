'use client';

import { useEffect } from 'react';

export default function HomeEffects() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.12 });

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach((element) => observer.observe(element));

    const handleClick = (event: Event) => {
      const anchor = event.currentTarget as HTMLAnchorElement;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const internalLinks = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    internalLinks.forEach((anchor) => anchor.addEventListener('click', handleClick));
    return () => {
      observer.disconnect();
      internalLinks.forEach((anchor) => anchor.removeEventListener('click', handleClick));
    };
  }, []);

  return null;
}
