import { motion } from 'framer-motion';
import { t, type Lang } from '../i18n';
import { IMG } from '../images';

interface Props { lang: Lang }

const WHY = [
  { titleKey: 'why_1', descKey: 'why_1_desc', icon: '🛡️', num: '01' },
  { titleKey: 'why_2', descKey: 'why_2_desc', icon: '👤', num: '02' },
  { titleKey: 'why_3', descKey: 'why_3_desc', icon: '💎', num: '03' },
  { titleKey: 'why_4', descKey: 'why_4_desc', icon: '🔄', num: '04' },
];

export default function WhyUs({ lang }: Props) {
  return (
    <section id="why" className="section-y relative overflow-hidden bg-app-alt">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(201,162,39,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(22,38,79,0.3) 0%, transparent 50%)',
        }} />
      </div>

      <div className="container-x relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Image collage with 3D effect */}
          <div className="relative h-[600px] reveal-left">
            {/* Main image */}
            <motion.div
              className="absolute top-0 left-0 w-3/4 h-3/4 rounded-3xl overflow-hidden"
              style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.6)' }}
              whileHover={{ scale: 1.02, rotate: -1 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={IMG.registan}
                alt="Registon"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(22,38,79,0.2), transparent)' }} />
            </motion.div>

            {/* Second image */}
            <motion.div
              className="absolute bottom-0 right-0 w-2/3 h-2/3 rounded-3xl overflow-hidden animate-float-delay"
              style={{ boxShadow: '0 30px 60px rgba(0,0,0,0.5)', border: '2px solid rgba(201,162,39,0.2)' }}
              whileHover={{ scale: 1.02, rotate: 1 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={IMG.shahizinda}
                alt="Shohi Zinda"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Third small image */}
            <motion.div
              className="absolute top-1/3 right-4 w-1/3 h-44 rounded-2xl overflow-hidden animate-float"
              style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.5)', border: '2px solid rgba(201,162,39,0.15)' }}
            >
              <img
                src={IMG.bukhara}
                alt="Buxoro"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Badge */}
            <motion.div
              className="absolute bottom-8 left-8 glass rounded-2xl p-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full flex items-center justify-center pulse-ring" style={{ background: 'linear-gradient(135deg, #C9A227, #E6C766)' }}>
                  <span className="text-xl">🏆</span>
                </div>
                <div>
                  <div className="font-serif text-xl font-bold gold-text">10+</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t('stat_years', lang)}</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Why cards */}
          <div className="reveal-right">
            <div className="section-tag mb-4">{t('why_tag', lang)}</div>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4 leading-[1.15] pb-1">{t('why_title', lang)}</h2>
            <p className="mb-10 text-lg" style={{ color: 'var(--text-muted)' }}>
              {lang === 'uz' ? "Columba Travel — sizning ishonchli sayohat hamkoringiz." : lang === 'ru' ? "Columba Travel — ваш надёжный туристический партнёр." : "Columba Travel — your trusted travel partner."}
            </p>

            <div className="flex flex-col gap-4">
              {WHY.map((w, i) => (
                <motion.div
                  key={w.num}
                  className="why-card p-6 flex items-start gap-5 cursor-default"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ x: 8 }}
                >
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-xl"
                    style={{ background: 'rgba(201,162,39,0.1)', border: '1px solid rgba(201,162,39,0.2)' }}
                  >
                    {w.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-serif text-lg font-bold text-white">{t(w.titleKey, lang)}</h3>
                      <span className="text-xs font-bold" style={{ color: 'rgba(201,162,39,0.4)' }}>{w.num}</span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{t(w.descKey, lang)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
