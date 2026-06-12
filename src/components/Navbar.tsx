import { useState, useEffect } from 'react';
import { t, type Lang } from '../i18n';
import type { Theme } from '../App';

interface Props {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
}

function ThemeToggle({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  const isDark = theme === 'dark';
  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label="Toggle theme"
      className="relative w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors"
      style={{ background: 'var(--surface-2)', border: '1px solid var(--border-gold)', color: 'var(--gold)' }}
    >
      {isDark ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
        </svg>
      ) : (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  );
}

const LINKS = [
  { key: 'nav_destinations', href: '#destinations' },
  { key: 'nav_services',     href: '#services' },
  { key: 'nav_about',        href: '#why' },
  { key: 'nav_contact',      href: '#contact' },
];

export default function Navbar({ lang, setLang, theme, setTheme }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <a
      href={href}
      onClick={() => setMobileOpen(false)}
      className="relative text-sm font-medium tracking-wide transition-colors duration-200 group nav-link"
      style={{ color: scrolled ? 'var(--text-soft)' : 'rgba(255,255,255,0.85)' }}
    >
      {label}
      <span
        className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
        style={{ background: 'linear-gradient(90deg,#C9A227,#E6C766)' }}
      />
    </a>
  );

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'nav-solid' : 'nav-transparent'}`}
        style={{ padding: scrolled ? '14px 0' : '22px 0' }}
      >
        <div className="container-x flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                <circle cx="22" cy="22" r="21" stroke="#C9A227" strokeWidth="1.5" opacity="0.5"/>
                <path d="M22 8 C14 12, 10 20, 14 26 C16 30, 20 32, 22 30 C24 28, 26 24, 24 18 C22 14, 18 10, 22 8Z" fill="#C9A227" opacity="0.9"/>
                <path d="M14 26 C10 24, 8 20, 10 16 L14 26Z" fill="#C9A227" opacity="0.6"/>
                <circle cx="22" cy="22" r="3" fill="rgba(201,162,39,0.3)"/>
              </svg>
            </div>
            <div>
              <div className="font-serif text-lg font-bold tracking-[3px] leading-none" style={{ color: scrolled ? 'var(--text)' : '#fff' }}>COLUMBA</div>
              <div className="text-[9px] tracking-[4px] uppercase" style={{ color: '#C9A227', letterSpacing: '4px' }}>TRAVEL</div>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {LINKS.map(l => <NavLink key={l.key} href={l.href} label={t(l.key, lang)} />)}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            {/* Theme toggle */}
            <ThemeToggle theme={theme} setTheme={setTheme} />

            {/* Lang switcher */}
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-full" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
              {(['uz','ru','en'] as Lang[]).map(l => (
                <button key={l} onClick={() => setLang(l)} className={`lang-pill ${lang === l ? 'active' : ''}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="hidden lg:block btn-gold px-5 py-2.5 text-sm font-bold tracking-wide whitespace-nowrap"
            >
              {t('nav_cta', lang)}
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
            >
              <span className={`block h-0.5 w-6 transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ background: '#C9A227' }} />
              <span className={`block h-0.5 w-4 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} style={{ background: '#C9A227' }} />
              <span className={`block h-0.5 w-6 transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ background: '#C9A227' }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40" style={{ background: 'rgba(0,0,0,0.7)' }} onClick={() => setMobileOpen(false)}>
          <div
            className="mobile-menu absolute right-0 top-0 bottom-0 w-72 p-8 flex flex-col gap-8"
            style={{ background: 'var(--bg)', borderLeft: '1px solid var(--border-gold)' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="font-serif text-xl font-bold tracking-[3px]" style={{ color: 'var(--text)' }}>COLUMBA</div>
            <div className="flex flex-col gap-6 mt-4">
              {LINKS.map(l => (
                <a
                  key={l.key}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium transition-colors"
                  style={{ color: 'var(--text-soft)' }}
                >
                  {t(l.key, lang)}
                </a>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              {(['uz','ru','en'] as Lang[]).map(l => (
                <button key={l} onClick={() => setLang(l)} className={`lang-pill ${lang === l ? 'active' : ''}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-gold px-6 py-3 text-center font-bold mt-auto">
              {t('nav_cta', lang)}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
