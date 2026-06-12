import { useEffect, useRef, useState } from 'react';
import { t, type Lang } from '../i18n';

interface Props { lang: Lang }

const STATS = [
  { num: 5000, suffix: '+', key: 'stat_clients', icon: '👥' },
  { num: 120,  suffix: '+', key: 'stat_destinations', icon: '✈️' },
  { num: 10,   suffix: '',  key: 'stat_years', icon: '🏆' },
  { num: 24,   suffix: '/7',key: 'stat_support', icon: '💬' },
];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const dur = 1800;
    const steps = 60;
    const step = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(current));
    }, dur / steps);
    return () => clearInterval(timer);
  }, [active, target]);
  return <>{val}{suffix}</>;
}

export default function StatsStrip({ lang }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-20 overflow-hidden" style={{ background: 'linear-gradient(135deg, #16264F 0%, #0d1a35 100%)' }}>
      {/* Decorative lines */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.05 }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className="absolute top-0 bottom-0 w-px" style={{ left: `${(i + 1) * 12.5}%`, background: 'linear-gradient(to bottom, transparent, #C9A227, transparent)' }} />
        ))}
      </div>

      <div className="container-x">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x" style={{ borderColor: 'rgba(201,162,39,0.15)' }}>
          {STATS.map((s, i) => (
            <div key={s.key} className="flex flex-col items-center text-center px-8 reveal-up" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div
                className="font-serif font-bold mb-2"
                style={{ fontSize: 'clamp(40px, 5vw, 64px)', background: 'linear-gradient(135deg, #C9A227, #E6C766)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              >
                <CountUp target={s.num} suffix={s.suffix} active={visible} />
              </div>
              <div className="text-sm font-medium tracking-wide" style={{ color: 'rgba(255,255,255,0.65)' }}>
                {t(s.key, lang)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
