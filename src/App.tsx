import { useState, useEffect } from 'react';
import type { Lang } from './i18n';
import { useReveal } from './hooks/useReveal';

import Cursor       from './components/Cursor';
import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import StatsStrip   from './components/StatsStrip';
import Destinations from './components/Destinations';
import Services     from './components/Services';
import WhyUs        from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Gallery      from './components/Gallery';
import CTA          from './components/CTA';
import Contact      from './components/Contact';
import Footer       from './components/Footer';

export type Theme = 'dark' | 'light';

export default function App() {
  const [lang, setLang] = useState<Lang>('uz');
  const [theme, setTheme] = useState<Theme>('dark');
  useReveal();

  // Apply theme to <html> so CSS variables cascade everywhere
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const links = document.querySelectorAll('a[href^="#"]');
    const handler = (e: Event) => {
      e.preventDefault();
      const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
      const target = document.querySelector(href || '');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    links.forEach(l => l.addEventListener('click', handler));
    return () => links.forEach(l => l.removeEventListener('click', handler));
  }, [lang]);

  return (
    <div style={{ background: 'var(--bg)', overflowX: 'clip', position: 'relative', width: '100%', transition: 'background 0.4s ease' }}>
      <Cursor />
      <Navbar     lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <Hero       lang={lang} />
      <StatsStrip lang={lang} />
      <Destinations lang={lang} />
      <Services   lang={lang} />
      <WhyUs      lang={lang} />
      <Testimonials lang={lang} />
      <Gallery    lang={lang} />
      <CTA        lang={lang} />
      <Contact    lang={lang} />
      <Footer     lang={lang} />
    </div>
  );
}
