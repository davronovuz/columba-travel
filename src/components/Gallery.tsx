import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { t, type Lang } from '../i18n';
import { IMG } from '../images';

interface Props { lang: Lang }

const PHOTOS = [
  { src: IMG.registan,    alt: 'Registon Samarqand', span: 'row-span-2' },
  { src: IMG.bukhara,     alt: 'Buxoro Poi Kalon' },
  { src: IMG.khiva,       alt: 'Xiva Itchan Kala' },
  { src: IMG.shahizinda,  alt: 'Shohi Zinda', span: 'col-span-2' },
  { src: IMG.chorminor,   alt: 'Chor Minor' },
  { src: IMG.termez,      alt: 'Termiz' },
  { src: IMG.bibikhanym,  alt: 'Bibi Xonim', span: 'row-span-2' },
  { src: IMG.guremir,     alt: 'Gur Emir' },
];

export default function Gallery({ lang }: Props) {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section className="section-y relative bg-app">
      <div className="container-x">
        <div className="text-center mb-16">
          <div className="section-tag reveal-up mb-4">{t('gallery_tag', lang)}</div>
          <h2 className="font-serif text-4xl md:text-5xl text-white reveal-up delay-1 leading-[1.15] pb-2">{t('gallery_title', lang)}</h2>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[200px] reveal-up delay-2">
          {PHOTOS.map((p, i) => (
            <motion.div
              key={i}
              className={`relative overflow-hidden rounded-2xl cursor-pointer ${p.span || ''}`}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
              onClick={() => setLightbox(p.src)}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300" style={{ background: 'rgba(22,38,79,0.5)' }}>
                <div className="w-12 h-12 rounded-full border-2 flex items-center justify-center" style={{ borderColor: '#C9A227', color: '#C9A227' }}>
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox}
              alt=""
              className="max-w-5xl max-h-[85vh] w-full object-contain rounded-2xl"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={e => e.stopPropagation()}
            />
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
