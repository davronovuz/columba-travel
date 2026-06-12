import { useState } from 'react';
import { motion } from 'framer-motion';
import { t, type Lang } from '../i18n';
import { IMG } from '../images';

interface Props { lang: Lang }

const DESTS = [
  {
    key: 'samarkand',
    nameUz: 'Samarqand', nameRu: 'Самарканд', nameEn: 'Samarkand',
    country: "O'zbekiston",
    countryRu: 'Узбекистан', countryEn: 'Uzbekistan',
    img: IMG.registan,
    price: '$199',
    tag: 'UNESCO',
    size: 'large',
  },
  {
    key: 'bukhara',
    nameUz: 'Buxoro', nameRu: 'Бухара', nameEn: 'Bukhara',
    country: "O'zbekiston",
    countryRu: 'Узбекистан', countryEn: 'Uzbekistan',
    img: IMG.bukhara,
    price: '$149',
    tag: 'History',
    size: 'small',
  },
  {
    key: 'khiva',
    nameUz: 'Xiva', nameRu: 'Хива', nameEn: 'Khiva',
    country: "O'zbekiston",
    countryRu: 'Узбекистан', countryEn: 'Uzbekistan',
    img: IMG.khiva,
    price: '$179',
    tag: 'Ancient',
    size: 'small',
  },
  {
    key: 'tashkent',
    nameUz: 'Toshkent', nameRu: 'Ташкент', nameEn: 'Tashkent',
    country: "O'zbekiston",
    countryRu: 'Узбекистан', countryEn: 'Uzbekistan',
    img: IMG.tashkent,
    price: '$99',
    tag: 'Capital',
    size: 'small',
  },
  {
    key: 'fergana',
    nameUz: 'Farg\'ona', nameRu: 'Фергана', nameEn: 'Fergana',
    country: "O'zbekiston",
    countryRu: 'Узбекистан', countryEn: 'Uzbekistan',
    img: IMG.fergana,
    price: '$129',
    tag: 'Culture',
    size: 'small',
  },
  {
    key: 'termez',
    nameUz: 'Termiz', nameRu: 'Термез', nameEn: 'Termez',
    country: "O'zbekiston",
    countryRu: 'Узбекистан', countryEn: 'Uzbekistan',
    img: IMG.termez,
    price: '$159',
    tag: 'Ancient',
    size: 'large',
  },
];

function getName(d: typeof DESTS[0], lang: Lang) {
  return lang === 'uz' ? d.nameUz : lang === 'ru' ? d.nameRu : d.nameEn;
}
function getCountry(d: typeof DESTS[0], lang: Lang) {
  return lang === 'uz' ? d.country : lang === 'ru' ? d.countryRu : d.countryEn;
}

export default function Destinations({ lang }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="destinations" className="section-y relative bg-app-alt">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,162,39,0.3), transparent)' }} />

      <div className="container-x">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag reveal-up mb-4">{t('dest_tag', lang)}</div>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4 reveal-up delay-1 leading-[1.15] pb-1">{t('dest_title', lang)}</h2>
          <p className="text-lg max-w-xl mx-auto reveal-up delay-2" style={{ color: 'var(--text-muted)' }}>{t('dest_subtitle', lang)}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[240px]">
          {/* Large card - Samarkand */}
          <motion.div
            className="dest-card md:col-span-2 md:row-span-2 cursor-pointer"
            onHoverStart={() => setHovered('samarkand')}
            onHoverEnd={() => setHovered(null)}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.4 }}
          >
            <img src={DESTS[0].img} alt={DESTS[0].nameEn} className="w-full h-full object-cover" style={{ height: '100%' }} />
            <div className="dest-overlay" />
            <div className="absolute top-4 left-4">
              <span className="text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: 'linear-gradient(135deg,#C9A227,#E6C766)', color: '#16264F' }}>
                {DESTS[0].tag}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="text-xs font-medium tracking-widest mb-1" style={{ color: 'rgba(255,255,255,0.7)' }}>{getCountry(DESTS[0], lang)}</div>
              <div className="flex items-end justify-between">
                <h3 className="font-serif text-3xl font-bold text-white">{getName(DESTS[0], lang)}</h3>
                <div className="text-right">
                  <div className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>{t('dest_from', lang)}</div>
                  <div className="gold-text font-bold text-xl">{DESTS[0].price}</div>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: hovered === 'samarkand' ? 1 : 0, y: hovered === 'samarkand' ? 0 : 10 }}
                className="mt-3"
              >
                <a href="#contact" className="btn-gold px-5 py-2 text-sm font-bold inline-block">
                  {t('dest_explore', lang)} →
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Small cards */}
          {DESTS.slice(1, 5).map((dest, i) => (
            <motion.div
              key={dest.key}
              className="dest-card cursor-pointer reveal-up"
              style={{ transitionDelay: `${i * 0.1}s` }}
              onHoverStart={() => setHovered(dest.key)}
              onHoverEnd={() => setHovered(null)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <img src={dest.img} alt={dest.nameEn} className="w-full h-full object-cover" style={{ height: '100%' }} />
              <div className="dest-overlay" />
              <div className="absolute top-3 left-3">
                <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: 'rgba(201,162,39,0.9)', color: '#16264F' }}>
                  {dest.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-xs mb-0.5" style={{ color: 'rgba(255,255,255,0.7)' }}>{getCountry(dest, lang)}</div>
                    <h3 className="font-serif text-xl font-bold text-white">{getName(dest, lang)}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>{t('dest_from', lang)}</div>
                    <div className="gold-text font-bold">{dest.price}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Large card - Termez */}
          <motion.div
            className="dest-card md:col-span-1 cursor-pointer"
            onHoverStart={() => setHovered('termez')}
            onHoverEnd={() => setHovered(null)}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <img src={DESTS[5].img} alt={DESTS[5].nameEn} className="w-full h-full object-cover" style={{ height: '100%' }} />
            <div className="dest-overlay" />
            <div className="absolute top-3 left-3">
              <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: 'rgba(201,162,39,0.9)', color: '#16264F' }}>
                {DESTS[5].tag}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-xs mb-0.5" style={{ color: 'rgba(255,255,255,0.7)' }}>{getCountry(DESTS[5], lang)}</div>
                  <h3 className="font-serif text-xl font-bold text-white">{getName(DESTS[5], lang)}</h3>
                </div>
                <div className="text-right">
                  <div className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>{t('dest_from', lang)}</div>
                  <div className="gold-text font-bold">{DESTS[5].price}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
