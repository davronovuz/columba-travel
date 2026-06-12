import { useState } from 'react';
import { motion } from 'framer-motion';
import { t, type Lang } from '../i18n';

interface Props { lang: Lang }

export default function Contact({ lang }: Props) {
  const [form, setForm] = useState({ name: '', phone: '', dest: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', dest: '', message: '' });
  };

  const INFO = [
    {
      icon: (
        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
          <circle cx="12" cy="9" r="2.5"/>
        </svg>
      ),
      label: t('contact_address_label', lang),
      value: t('contact_address', lang),
      href: 'https://maps.google.com?q=Samarkand+Penjikent+179',
    },
    {
      icon: (
        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.07 8.63a19.79 19.79 0 01-3.07-8.67A2 2 0 013 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
        </svg>
      ),
      label: t('contact_phone_label', lang),
      value: '+998 91 558-27-77',
      href: 'tel:+998915582777',
    },
    {
      icon: (
        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      label: t('contact_hours_label', lang),
      value: t('contact_hours', lang),
      href: null,
    },
  ];

  return (
    <section id="contact" className="section-y relative overflow-hidden bg-app-alt">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,162,39,0.3), transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,162,39,0.2), transparent)' }} />
      </div>

      <div className="container-x">
        <div className="text-center mb-16">
          <div className="section-tag reveal-up mb-4">{t('contact_tag', lang)}</div>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4 reveal-up delay-1 leading-[1.15] pb-1">{t('contact_title', lang)}</h2>
          <p className="text-lg max-w-xl mx-auto reveal-up delay-2" style={{ color: 'var(--text-muted)' }}>{t('contact_subtitle', lang)}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div className="reveal-left space-y-6">
            {INFO.map((info, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-5 p-6 rounded-2xl"
                style={{ background: 'var(--surface)', border: '1px solid rgba(201,162,39,0.08)' }}
                whileHover={{ x: 6, borderColor: 'rgba(201,162,39,0.25)' }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(201,162,39,0.1)', border: '1px solid rgba(201,162,39,0.2)', color: '#C9A227' }}
                >
                  {info.icon}
                </div>
                <div>
                  <div className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: 'rgba(201,162,39,0.7)' }}>{info.label}</div>
                  {info.href ? (
                    <a href={info.href} className="text-base font-medium text-white hover:text-yellow-400 transition-colors">{info.value}</a>
                  ) : (
                    <div className="text-base font-medium text-white">{info.value}</div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Social */}
            <div className="flex gap-3 pt-4">
              {[
                { href: 'https://t.me/columbatravel', label: 'Telegram', color: '#229ED9',
                  icon: <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                },
                { href: 'https://instagram.com/columbatravel', label: 'Instagram', color: '#E1306C',
                  icon: <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                },
              ].map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white transition-all"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                  whileHover={{ scale: 1.1, background: s.color, borderColor: s.color }}
                  transition={{ duration: 0.2 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="relative h-52 rounded-2xl overflow-hidden mt-2" style={{ background: 'rgba(22,38,79,0.4)', border: '1px solid rgba(201,162,39,0.1)' }}>
              <iframe
                className="map-frame"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12091.737782621985!2d66.9597!3d39.6542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f4d19f1bddd34e7%3A0x4ee51f84a45df63!2sSamarkand%2C%20Uzbekistan!5e0!3m2!1sen!2sus!4v1699999999999"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Columba Travel Location"
              />
            </div>
          </div>

          {/* Right: Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="p-8 rounded-3xl reveal-right"
            style={{ background: 'var(--surface)', border: '1px solid rgba(201,162,39,0.12)' }}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-serif text-2xl text-white mb-6">{t('contact_title', lang)}</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold tracking-wider mb-2" style={{ color: 'rgba(201,162,39,0.8)' }}>
                  {t('form_name', lang)}
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder={t('form_name', lang)}
                  className="form-input"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold tracking-wider mb-2" style={{ color: 'rgba(201,162,39,0.8)' }}>
                  {t('form_phone', lang)}
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  placeholder="+998 __ ___-__-__"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold tracking-wider mb-2" style={{ color: 'rgba(201,162,39,0.8)' }}>
                {t('form_dest', lang)}
              </label>
              <input
                type="text"
                value={form.dest}
                onChange={e => setForm(f => ({ ...f, dest: e.target.value }))}
                placeholder={t('form_dest', lang)}
                className="form-input"
              />
            </div>

            <div className="mb-6">
              <label className="block text-xs font-semibold tracking-wider mb-2" style={{ color: 'rgba(201,162,39,0.8)' }}>
                {t('form_message', lang)}
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                placeholder={t('form_message', lang)}
                className="form-input resize-none"
              />
            </div>

            <motion.button
              type="submit"
              className="btn-gold w-full py-4 text-base font-bold tracking-wide flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {sent ? (
                <>
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {t('form_success', lang)}
                </>
              ) : (
                <>
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                  {t('form_submit', lang)}
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
