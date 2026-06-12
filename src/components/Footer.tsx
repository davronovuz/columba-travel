import { useState } from 'react';
import { t, type Lang } from '../i18n';

interface Props { lang: Lang }

const LINKS = [
  { key: 'nav_destinations', href: '#destinations' },
  { key: 'nav_services',     href: '#services' },
  { key: 'nav_about',        href: '#why' },
  { key: 'nav_contact',      href: '#contact' },
];

export default function Footer({ lang }: Props) {
  const [email, setEmail] = useState('');

  return (
    <footer className="relative pt-16 pb-8 overflow-hidden bg-app-deep" style={{ borderTop: '1px solid var(--border-gold)' }}>
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,162,39,0.4), transparent)' }} />

      {/* Bg glow */}
      <div className="absolute bottom-0 left-1/2 w-96 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(22,38,79,0.3) 0%, transparent 70%)', transform: 'translateX(-50%)' }} />

      <div className="container-x relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                <circle cx="22" cy="22" r="21" stroke="#C9A227" strokeWidth="1.5" opacity="0.5"/>
                <path d="M22 8 C14 12, 10 20, 14 26 C16 30, 20 32, 22 30 C24 28, 26 24, 24 18 C22 14, 18 10, 22 8Z" fill="#C9A227" opacity="0.9"/>
                <path d="M14 26 C10 24, 8 20, 10 16 L14 26Z" fill="#C9A227" opacity="0.6"/>
              </svg>
              <div>
                <div className="font-serif text-xl font-bold tracking-[3px] text-white">COLUMBA</div>
                <div className="text-[9px] tracking-[4px]" style={{ color: '#C9A227' }}>TRAVEL</div>
              </div>
            </div>
            <p className="text-sm mb-6 max-w-xs leading-relaxed" style={{ color: 'var(--text-faint)' }}>
              {t('footer_tagline', lang)}
            </p>

            {/* Newsletter */}
            <p className="text-xs font-semibold tracking-wider mb-3" style={{ color: 'rgba(201,162,39,0.8)' }}>
              {t('footer_newsletter', lang)}
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Email"
                className="form-input flex-1 text-sm"
                style={{ padding: '10px 14px' }}
              />
              <button
                className="btn-gold px-4 py-2 text-sm font-bold flex-shrink-0"
                onClick={() => setEmail('')}
              >
                {t('footer_subscribe_btn', lang)}
              </button>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm tracking-wide">{t('footer_links', lang)}</h4>
            <ul className="space-y-3">
              {LINKS.map(l => (
                <li key={l.key}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors flex items-center gap-2 group"
                    style={{ color: 'var(--text-faint)' }}
                  >
                    <span className="w-4 h-px group-hover:w-6 transition-all" style={{ background: '#C9A227' }} />
                    <span className="group-hover:text-yellow-400">{t(l.key, lang)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm tracking-wide">{t('footer_contact_info', lang)}</h4>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--text-faint)' }}>
              <li className="flex items-start gap-2">
                <span style={{ color: '#C9A227', marginTop: 2 }}>📍</span>
                <span>{t('contact_address', lang)}</span>
              </li>
              <li className="flex items-center gap-2">
                <span style={{ color: '#C9A227' }}>📞</span>
                <a href="tel:+998915582777" className="hover:text-yellow-400 transition-colors">+998 91 558-27-77</a>
              </li>
              <li className="flex items-center gap-2">
                <span style={{ color: '#C9A227' }}>🕐</span>
                <span>{t('contact_hours', lang)}</span>
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[
                { href: 'https://t.me/columbatravel', label: 'Telegram',
                  icon: <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                },
                { href: 'https://instagram.com/columbatravel', label: 'Instagram',
                  icon: <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all hover:scale-110"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: 'var(--text-faint)' }}>
          <span>{t('footer_rights', lang)}</span>
          <span>
            {lang === 'uz' ? 'Samarqand, O\'zbekiston' : lang === 'ru' ? 'Самарканд, Узбекистан' : 'Samarkand, Uzbekistan'} · Made with ❤️
          </span>
        </div>
      </div>
    </footer>
  );
}
