import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { education } from '../data/education';
import { GraduationCap, MapPin, Calendar, Sparkles } from 'lucide-react';
import { magicalAudio } from '../components/SoundToggle';

export default function Education() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="section-container relative">
      {/* ========================================================
          ENVIRONMENT: THE HALL OF KNOWLEDGE
          Floating illuminated scrolls, ancient manuscripts, suspended candles
         ======================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft Lavender and Royal Purple Ambient Dimension Glow */}
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-gradient-radial from-accent/15 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-gradient-radial from-gold/15 via-transparent to-transparent blur-3xl" />

        {/* Floating Illuminated Academic Scrolls & Books */}
        {[
          { icon: '📜', x: '8%', y: '18%', dur: '7.5s', delay: '0s' },
          { icon: '📖', x: '88%', y: '25%', dur: '9s', delay: '1.2s' },
          { icon: '✨', x: '82%', y: '72%', dur: '6.5s', delay: '2s' },
          { icon: '📜', x: '10%', y: '80%', dur: '8s', delay: '0.8s' },
        ].map((item, i) => (
          <div
            key={i}
            className="absolute text-3xl md:text-4xl opacity-20 animate-float select-none"
            style={{
              left: item.x,
              top: item.y,
              animationDuration: item.dur,
              animationDelay: item.delay,
              filter: 'drop-shadow(0 0 10px rgba(197,166,106,0.5))',
            }}
          >
            {item.icon}
          </div>
        ))}

        {/* Suspended Celestial Lanterns on Thin Arcane Chains */}
        {[
          { x: '12%', y: '12%', chainH: 80, delay: '0s' },
          { x: '86%', y: '20%', chainH: 100, delay: '1.4s' },
        ].map((lantern, i) => (
          <div
            key={i}
            className="absolute z-10 flex flex-col items-center origin-top"
            style={{
              left: lantern.x,
              top: lantern.y,
              animation: `swing 4.8s ease-in-out infinite alternate`,
              animationDelay: lantern.delay,
            }}
          >
            <div
              className="w-0.5 bg-gradient-to-b from-transparent via-gold/40 to-gold"
              style={{ height: `${lantern.chainH}px` }}
            />
            <div className="relative w-7 h-10 rounded border border-gold/70 bg-[#160d25]/90 flex items-center justify-center shadow-[0_0_30px_rgba(197,166,106,0.6)]">
              <div className="w-2.5 h-3 rounded-full bg-gold shadow-[0_0_15px_#e8c872,0_0_30px_#ffaa00] animate-pulse" />
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-9 h-2.5 border-t-2 border-gold/70 bg-[#1a0e2e] rounded-t" />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionTitle
          subtitle="The Hall of Knowledge"
          title="ACADEMIC MILESTONES"
          description="The scholastic timeline — accredited computer science specialization in AI & ML, engineering foundational studies, and academic honors."
        />

        {/* Central Magical Vertical Timeline */}
        <div className="relative mt-12 md:mt-16">
          {/* Glowing Arcane Timeline Spine with Rune Nodes */}
          <div
            className={`absolute left-6 md:left-1/2 top-0 bottom-0 w-1 transition-all duration-[2000ms] -translate-x-1/2 ${
              isVisible
                ? 'bg-gradient-to-b from-gold via-accent to-gold shadow-[0_0_15px_rgba(197,166,106,0.6)]'
                : 'bg-transparent'
            }`}
          />

          {education.map((edu, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={edu.id}
                className={`relative flex items-start gap-8 mb-14 md:mb-18 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Center Node Emblem */}
                <div
                  className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full border-2 border-gold bg-[#12081f] z-20 flex items-center justify-center transition-all duration-700 ${
                    isVisible ? 'scale-100 opacity-100 shadow-[0_0_20px_#c5a66a]' : 'scale-0 opacity-0'
                  }`}
                  style={{ transitionDelay: `${400 + index * 250}ms` }}
                >
                  <Sparkles size={14} className="text-gold animate-pulse" />
                </div>

                {/* Timeline Card — Ancient Academic Parchment & Gold Borders */}
                <div
                  className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${500 + index * 250}ms` }}
                >
                  <div
                    className="group relative p-6 sm:p-7 rounded-2xl border border-gold/30 hover:border-gold/70 transition-all duration-500 cursor-hover hover:-translate-y-2"
                    style={{
                      background: 'radial-gradient(circle at top left, rgba(37, 27, 58, 0.92), rgba(16, 19, 38, 0.96))',
                      boxShadow: '0 0 40px rgba(16, 19, 38, 0.8), inset 0 0 25px rgba(197, 166, 106, 0.08)',
                    }}
                    onMouseEnter={() => magicalAudio.playWandChime()}
                  >
                    {/* Antique Runic Corner Accents */}
                    <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-gold/40 group-hover:border-gold transition-colors" />
                    <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-gold/40 group-hover:border-gold transition-colors" />

                    {/* Header: Icon & Period Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(197,166,106,0.3)]">
                        {edu.icon}
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-inter font-medium bg-accent/20 border border-accent/40 text-magical-glow">
                        <Calendar size={12} />
                        {edu.period}
                      </span>
                    </div>

                    {/* Degree & Institution */}
                    <h3 className="font-cinzel text-lg sm:text-xl font-bold text-gold group-hover:text-gold-glow transition-all mb-1">
                      {edu.degree}
                    </h3>

                    <div className="flex items-center gap-2 text-sm text-secondary-text mb-3">
                      <GraduationCap size={15} className="text-accent shrink-0" />
                      <span className="font-medium text-text">{edu.institution}</span>
                    </div>

                    {edu.location && (
                      <div className="flex items-center gap-1.5 text-xs text-secondary-text/80 mb-4">
                        <MapPin size={12} className="text-gold/60 shrink-0" />
                        <span>{edu.location}</span>
                      </div>
                    )}
                    {edu.board && (
                      <div className="flex items-center gap-1.5 text-xs text-secondary-text/80 mb-4">
                        <span className="font-cinzel text-gold/70 text-[11px]">Affiliation:</span>
                        <span>{edu.board} Curriculum</span>
                      </div>
                    )}

                    <p className="font-inter text-xs sm:text-sm text-secondary-text leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}