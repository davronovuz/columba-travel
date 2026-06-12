import { motion } from 'framer-motion';
import { t, type Lang } from '../i18n';

interface Props { lang: Lang }

const SERVICES = [
  {
    key: 'packages',
    titleKey: 'serv_packages',
    descKey: 'serv_packages_desc',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
    gradient: 'from-amber-500/10 to-yellow-600/5',
  },
  {
    key: 'visa',
    titleKey: 'serv_visa',
    descKey: 'serv_visa_desc',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
        <line x1="6" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="18" y2="15"/>
      </svg>
    ),
    gradient: 'from-blue-500/10 to-indigo-600/5',
  },
  {
    key: 'flights',
    titleKey: 'serv_flights',
    descKey: 'serv_flights_desc',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 16l-4.35-1.45L21 5l-1.73-1L12 10 4.65 7.27 3 9l7 3-2 3.5L5 17l1 2 3.5-1L12 21l2-3.5L21 16z"/>
      </svg>
    ),
    gradient: 'from-emerald-500/10 to-teal-600/5',
  },
  {
    key: 'hotels',
    titleKey: 'serv_hotels',
    descKey: 'serv_hotels_desc',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    gradient: 'from-purple-500/10 to-pink-600/5',
  },
];

export default function Services({ lang }: Props) {
  return (
    <section id="services" className="section-y relative overflow-hidden bg-app">
      {/* Decorative orbs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.06) 0%, transparent 70%)', transform: 'translate(-50%, -50%)' }} />
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(22,38,79,0.3) 0%, transparent 70%)', transform: 'translate(50%, -50%)' }} />

      <div className="container-x relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag reveal-up mb-4">{t('serv_tag', lang)}</div>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4 reveal-up delay-1 leading-[1.15] pb-1">{t('serv_title', lang)}</h2>
          <p className="text-lg max-w-xl mx-auto reveal-up delay-2" style={{ color: 'var(--text-muted)' }}>{t('serv_subtitle', lang)}</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.key}
              className={`serv-card p-8 reveal-up`}
              style={{ transitionDelay: `${i * 0.12}s` }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Icon */}
              <div
                className="mb-6 p-4 rounded-2xl inline-flex"
                style={{
                  background: 'rgba(201,162,39,0.08)',
                  border: '1px solid rgba(201,162,39,0.15)',
                  color: '#C9A227',
                }}
              >
                {s.icon}
              </div>

              {/* Number */}
              <div className="text-xs font-bold tracking-widest mb-3" style={{ color: 'rgba(201,162,39,0.4)' }}>
                0{i + 1}
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl font-bold text-white mb-3">{t(s.titleKey, lang)}</h3>

              {/* Desc */}
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{t(s.descKey, lang)}</p>

              {/* Arrow */}
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
                <a href="#contact" className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-yellow-400" style={{ color: '#C9A227' }}>
                  <span>{t('dest_explore', lang)}</span>
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
