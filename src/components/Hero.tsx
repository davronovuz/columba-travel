import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { t, type Lang } from '../i18n';
import ParticleField from './ParticleField';
import Globe3D from './Globe3D';
import { HERO_IMAGES as BG_IMAGES } from '../images';

interface Props { lang: Lang }

export default function Hero({ lang }: Props) {
  const [imgIdx, setImgIdx] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setImgIdx(i => (i + 1) % BG_IMAGES.length);
    }, 6000);
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center" style={{ background: '#05091a' }}>
      {/* Background images */}
      {BG_IMAGES.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1500"
          style={{
            opacity: i === imgIdx ? 1 : 0,
            zIndex: 0,
            backgroundImage: `url(${src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            animation: i === imgIdx ? 'kenBurns 18s ease-in-out infinite' : 'none',
          }}
        />
      ))}

      {/* Strong dual-layer overlay for text readability */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background: 'linear-gradient(90deg, rgba(5,9,26,0.96) 0%, rgba(5,9,26,0.85) 38%, rgba(5,9,26,0.55) 65%, rgba(5,9,26,0.4) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background: 'linear-gradient(180deg, rgba(5,9,26,0.7) 0%, transparent 25%, transparent 70%, rgba(5,9,26,0.8) 100%)',
        }}
      />

      {/* Particle field */}
      <div className="absolute inset-0" style={{ zIndex: 2 }}>
        <ParticleField />
      </div>

      {/* Globe (desktop, behind text on right) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.55, scale: 1 }}
        transition={{ delay: 0.4, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block absolute"
        style={{ zIndex: 2, right: '4%', top: '50%', transform: 'translateY(-50%)' }}
      >
        <div className="relative">
          <div
            className="absolute -inset-16 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.18) 0%, transparent 70%)' }}
          />
          <Globe3D />
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative w-full container-x pt-28 pb-20" style={{ zIndex: 4 }}>
        <div className="max-w-2xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="section-tag mb-6"
          >
            {t('hero_tag', lang)}
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif mb-6"
            style={{ fontSize: 'clamp(42px, 6vw, 78px)', lineHeight: 1.05, textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}
          >
            <span className="block" style={{ color: '#fff' }}>{t('hero_title_1', lang)}</span>
            <span className="block gold-text">{t('hero_title_2', lang)}</span>
            <span className="block" style={{ fontSize: '0.6em', opacity: 0.9, color: '#fff' }}>{t('hero_title_3', lang)}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mb-9 max-w-lg"
            style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, fontSize: 'clamp(15px, 1.6vw, 18px)', textShadow: '0 2px 14px rgba(0,0,0,0.5)' }}
          >
            {t('hero_subtitle', lang)}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7 }}
            className="flex items-center gap-4 flex-wrap"
          >
            <a href="#contact" className="btn-gold px-7 py-3.5 text-sm font-bold tracking-wide inline-flex items-center gap-2">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.07 8.63a19.79 19.79 0 01-3.07-8.67A2 2 0 013 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              {t('nav_cta', lang)}
            </a>
            <a href="#destinations" className="btn-outline-gold px-7 py-3.5 text-sm font-semibold tracking-wide inline-flex items-center gap-2" style={{ background: 'rgba(5,9,26,0.4)' }}>
              {t('dest_tag', lang)}
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="flex items-center gap-10 mt-12 pt-8"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            {[
              { num: '5000+', key: 'stat_clients' },
              { num: '120+',  key: 'stat_destinations' },
              { num: '10',    key: 'stat_years' },
            ].map(s => (
              <div key={s.key}>
                <div className="gold-text font-serif text-2xl md:text-3xl font-bold">{s.num}</div>
                <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.65)' }}>{t(s.key, lang)}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 hidden md:flex"
        style={{ zIndex: 4 }}
      >
        <span className="text-[10px] tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.6)' }}>{t('hero_scroll', lang)}</span>
        <div className="w-px h-10 relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.15)' }}>
          <motion.div
            className="absolute top-0 left-0 right-0"
            style={{ background: 'linear-gradient(to bottom, #C9A227, transparent)', height: '40%' }}
            animate={{ y: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        </div>
      </motion.div>

      {/* Carousel dots */}
      <div className="absolute bottom-7 right-6 flex gap-2" style={{ zIndex: 4 }}>
        {BG_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setImgIdx(i)}
            aria-label={`Slide ${i + 1}`}
            className="transition-all duration-300 rounded-full"
            style={{
              width: i === imgIdx ? 24 : 8,
              height: 8,
              background: i === imgIdx ? '#C9A227' : 'rgba(255,255,255,0.35)',
            }}
          />
        ))}
      </div>
    </section>
  );
}
