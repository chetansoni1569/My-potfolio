import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { achievements } from '../data/achievements';
import { Sparkles } from 'lucide-react';
import { magicalAudio } from '../components/SoundToggle';

const categoryColors: Record<string, { border: string; glow: string; badge: string }> = {
  patent: {
    border: 'border-gold/60',
    glow: 'shadow-[0_0_40px_rgba(197,166,106,0.35)]',
    badge: 'bg-gold/15 text-gold border-gold/40',
  },
  competitive: {
    border: 'border-accent/50',
    glow: 'shadow-[0_0_40px_rgba(119,87,168,0.35)]',
    badge: 'bg-accent/20 text-magical-glow border-accent/40',
  },
  opensource: {
    border: 'border-teal/50',
    glow: 'shadow-[0_0_40px_rgba(71,127,131,0.35)]',
    badge: 'bg-teal/20 text-teal border-teal/40',
  },
  club: {
    border: 'border-purple-400/50',
    glow: 'shadow-[0_0_40px_rgba(192,132,252,0.3)]',
    badge: 'bg-purple-400/20 text-purple-300 border-purple-400/40',
  },
};

export default function Achievements() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="achievements" ref={sectionRef} className="section-container relative">
      {/* ========================================================
          ENVIRONMENT: THE GRAND HALL OF HONOUR
          Ornate stone pillars, antique golden trophies, spotlights
         ======================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Ornate Ancient Pillars on Flanks */}
        <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#0e1326] via-[#1c152e]/80 to-transparent border-r border-gold/20" />
        <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#0e1326] via-[#1c152e]/80 to-transparent border-l border-gold/20" />

        {/* Cinematic Downward Spotlights */}
        <div className="absolute top-0 left-1/3 w-36 h-[110%] bg-gradient-to-b from-gold/20 via-gold/5 to-transparent blur-2xl" />
        <div className="absolute top-0 right-1/3 w-36 h-[110%] bg-gradient-to-b from-accent/20 via-accent/5 to-transparent blur-2xl" />

        {/* Floating Antique Trophies & Medallions */}
        {['🏆', '🥇', '📜', '⭐', '🎖️'].map((glyph, i) => (
          <div
            key={i}
            className="absolute text-3xl md:text-5xl opacity-15 animate-float select-none"
            style={{
              left: `${14 + i * 18}%`,
              top: `${15 + (i % 2) * 60}%`,
              animationDelay: `${i * 1.5}s`,
            }}
          >
            {glyph}
          </div>
        ))}

        {/* Golden Dust Ambient Particles */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-gradient-radial from-gold/15 to-transparent blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionTitle
          subtitle="The Grand Hall of Honour"
          title="PRESTIGIOUS ACHIEVEMENTS"
          description="Honors bestowed within the Grand Hall — intellectual property patents, competitive algorithmic triumphs, and open-source accolades."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 items-stretch">
          {achievements.map((item, index) => {
            const styling = categoryColors[item.category] || categoryColors.competitive;
            return (
              <div
                key={item.id}
                className={`group relative p-7 rounded-3xl border ${styling.border} transition-all duration-700 cursor-hover hover:-translate-y-2.5 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                } hover:${styling.glow}`}
                style={{
                  transitionDelay: `${index * 120}ms`,
                  background: 'radial-gradient(circle at top left, rgba(37, 27, 58, 0.94), rgba(16, 19, 38, 0.98))',
                  boxShadow: '0 4px 25px rgba(16, 19, 38, 0.8)',
                }}
                onMouseEnter={() => magicalAudio.playWandChime()}
              >
                {/* Antique corner finials */}
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-gold/50" />
                <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-gold/50" />

                {/* Trophy Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-13 h-13 rounded-2xl bg-gold/15 border border-gold/35 flex items-center justify-center text-3xl group-hover:scale-115 group-hover:rotate-6 transition-all shadow-[0_0_20px_rgba(197,166,106,0.3)]">
                    {item.icon}
                  </div>
                  {item.status && (
                    <span className={`px-3 py-1 rounded-full text-[11px] font-cinzel font-bold border ${styling.badge}`}>
                      {item.status}
                    </span>
                  )}
                </div>

                <h3 className="font-cinzel text-lg sm:text-xl font-bold text-gold group-hover:text-gold-glow transition-all mb-1">
                  {item.title}
                </h3>

                <p className="font-inter text-xs font-medium text-magical-glow mb-3">
                  {item.organization}
                </p>

                <p className="font-inter text-xs sm:text-sm text-secondary-text leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Proof Link or Verification if present */}
                {item.link && (
                  <div className="pt-3 border-t border-gold/15 flex items-center justify-between">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-cinzel font-semibold text-gold hover:text-[#F1EBDD] transition-colors"
                    >
                      <Sparkles size={12} />
                      VIEW OFFICIAL RECORD
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}