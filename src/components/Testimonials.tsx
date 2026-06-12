import { useRef } from 'react';
import { motion } from 'framer-motion';
import { t, type Lang } from '../i18n';

interface Props { lang: Lang }

const REVIEWS = [
  { name: 'Aziz Karimov',    city: 'Toshkent',   stars: 5, avatar: 'AK', text_uz: "Columba Travel bilan Samarqand safarim hayotimning eng yaxshi tajribalaridan biri bo'ldi. Professional xizmat, qulay narxlar!", text_ru: "Поездка в Самарканд с Columba Travel стала одним из лучших впечатлений в моей жизни. Профессиональный сервис, доступные цены!", text_en: "My trip to Samarkand with Columba Travel was one of the best experiences of my life. Professional service, affordable prices!" },
  { name: 'Мария Соколова',  city: 'Москва',     stars: 5, avatar: 'МС', text_uz: "Ajoyib xizmat! Viza rasmiylashtirish juda tez va muammosiz bo'ldi. Rahmat Columba jamoasiga!", text_ru: "Отличный сервис! Оформление визы прошло очень быстро и без проблем. Спасибо команде Columba!", text_en: "Excellent service! Visa processing was very fast and hassle-free. Thanks to the Columba team!" },
  { name: 'James Mitchell',  city: 'London',     stars: 5, avatar: 'JM', text_uz: "Incredibe experience! The local tours in Uzbekistan were beyond expectations. Highly recommend Columba Travel!", text_ru: "Невероятный опыт! Местные туры по Узбекистану превзошли все ожидания. Очень рекомендую!", text_en: "Incredible experience! The local tours in Uzbekistan were beyond expectations. Highly recommend Columba Travel!" },
  { name: 'Dilnoza Yusupova', city: 'Samarqand', stars: 5, avatar: 'DY', text_uz: "Shaxsiy menejerimiz bizni butun sayohat davomida qo'llab-quvvatladi. Juda professional!", text_ru: "Наш личный менеджер поддерживал нас на протяжении всего путешествия. Очень профессионально!", text_en: "Our personal manager supported us throughout the entire trip. Very professional!" },
  { name: 'Рустам Назаров',  city: 'Бухара',     stars: 5, avatar: 'РН', text_uz: "Buxoro va Xivaga qilgan sayohatimiz uchun raxmat! Hamma narsa mukammal tashkil qilingan edi.", text_ru: "Спасибо за организацию нашей поездки в Бухару и Хиву! Всё было организовано идеально.", text_en: "Thanks for organizing our trip to Bukhara and Khiva! Everything was perfectly arranged." },
  { name: 'Sarah Johnson',   city: 'New York',   stars: 5, avatar: 'SJ', text_uz: "Uzbekistan is magical and Columba made it even more special. The best travel agency I've worked with!", text_ru: "Узбекистан волшебный, и Columba сделал его ещё более особенным. Лучшее туристическое агентство!", text_en: "Uzbekistan is magical and Columba made it even more special. The best travel agency I've worked with!" },
];

function getText(r: typeof REVIEWS[0], lang: Lang) {
  return lang === 'uz' ? r.text_uz : lang === 'ru' ? r.text_ru : r.text_en;
}

export default function Testimonials({ lang }: Props) {
  const track = useRef<HTMLDivElement>(null);

  const doubled = [...REVIEWS, ...REVIEWS];

  return (
    <section className="section-y relative overflow-hidden bg-app">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.04) 0%, transparent 70%)' }} />

      <div className="container-x mb-16">
        <div className="text-center">
          <div className="section-tag reveal-up mb-4">{t('test_tag', lang)}</div>
          <h2 className="font-serif text-4xl md:text-5xl text-white reveal-up delay-1 leading-[1.15] pb-2">{t('test_title', lang)}</h2>
        </div>
      </div>

      {/* Scrolling cards */}
      <div className="relative overflow-hidden" style={{ maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)' }}>
        <div ref={track} className="animate-marquee flex gap-6 py-4">
          {doubled.map((r, i) => (
            <motion.div
              key={i}
              className="test-card p-6 w-80 flex-shrink-0"
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(r.stars)].map((_, s) => (
                  <svg key={s} width="16" height="16" fill="#C9A227" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-soft)' }}>
                "{getText(r, lang)}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #C9A227, #E6C766)', color: '#16264F' }}
                >
                  {r.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm text-white">{r.name}</div>
                  <div className="text-xs" style={{ color: 'var(--text-faint)' }}>{r.city}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
