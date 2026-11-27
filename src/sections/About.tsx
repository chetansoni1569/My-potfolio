import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { profile } from '../data/profile';
import { GraduationCap, Code2, Brain, Sparkles, Flame } from 'lucide-react';
import { magicalAudio } from '../components/SoundToggle';

export default function About() {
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

  const libraryPillars = [
    {
      icon: GraduationCap,
      title: 'Current Degree',
      subtitle: 'B.Tech CSE (AI & ML)',
      institution: 'Mirai School of Technology (2025–2029)',
      description: 'Specializing in machine learning algorithms, deep neural architectures, and intelligent systems engineering.',
    },
    {
      icon: Code2,
      title: 'Full-Stack Development',
      subtitle: 'MERN Stack Engineering',
      institution: 'React.js, Node.js, Express.js, MongoDB',
      description: 'Hands-on architectural experience engineering high-throughput web apps, session systems, and secure RESTful APIs.',
    },
    {
      icon: Brain,
      title: 'Algorithmic Mastery',
      subtitle: 'Competitive Programming',
      institution: 'Codeforces & LeetCode (200+ Solved)',
      description: 'Continuous algorithmic duels focused on graph theory, dynamic programming, and greedy optimization.',
    },
    {
      icon: Sparkles,
      title: 'Pioneering Innovation',
      subtitle: 'Patent Filed — Vista AI',
      institution: 'Intellectual Property India',
      description: 'Invented an AI-powered assistive navigation and computer vision safety system for visually impaired individuals.',
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="section-container relative">
      {/* ========================================================
          ENVIRONMENT: THE ENCHANTED LIBRARY
          Tall bookshelves, floating manuscripts, floating candles
         ======================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Bookshelf Silhouettes on Flanks */}
        <div className="absolute top-0 left-0 bottom-0 w-28 md:w-56 bg-gradient-to-r from-[#0e1326] via-[#1b142e]/70 to-transparent border-r border-gold/15" />
        <div className="absolute top-0 right-0 bottom-0 w-28 md:w-56 bg-gradient-to-l from-[#0e1326] via-[#1b142e]/70 to-transparent border-l border-gold/15" />

        {/* Floating Antique Spellbooks */}
        {[
          { emoji: '📖', x: '12%', y: '16%', delay: '0s', dur: '7.5s' },
          { emoji: '📚', x: '84%', y: '20%', delay: '1.5s', dur: '8.5s' },
          { emoji: '📜', x: '8%', y: '68%', delay: '2.5s', dur: '6s' },
          { emoji: '📕', x: '88%', y: '65%', delay: '3.2s', dur: '9s' },
        ].map((item, i) => (
          <div
            key={i}
            className="absolute text-3xl md:text-5xl opacity-20 animate-float select-none"
            style={{
              left: item.x,
              top: item.y,
              animationDelay: item.delay,
              animationDuration: item.dur,
              filter: 'drop-shadow(0 0 12px rgba(185, 164, 232, 0.4))',
            }}
          >
            {item.emoji}
          </div>
        ))}

        {/* Floating Candles with Warm Golden Halos */}
        {[
          { x: '18%', y: '28%' },
          { x: '76%', y: '30%' },
          { x: '16%', y: '78%' },
          { x: '82%', y: '50%' },
        ].map((candle, i) => (
          <div
            key={i}
            className="absolute flex flex-col items-center animate-pulse"
            style={{
              left: candle.x,
              top: candle.y,
              animationDuration: `${2.8 + i * 0.7}s`,
            }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_16px_#c5a66a,0_0_30px_#f59e0b]" />
            <div className="w-1.5 h-7 bg-gradient-to-b from-[#fef3c7] to-[#8c7e68] rounded-b-sm" />
          </div>
        ))}

        {/* Slanted Ethereal Light Rays penetrating Library Arched Windows */}
        <div className="absolute -top-20 left-1/4 w-36 h-[120%] bg-gradient-to-b from-accent/15 via-[#B9A4E8]/5 to-transparent rotate-12 blur-2xl" />
        <div className="absolute -top-20 right-1/4 w-40 h-[120%] bg-gradient-to-b from-gold/15 via-gold/5 to-transparent -rotate-12 blur-2xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionTitle
          subtitle="The Enchanted Library"
          title="ABOUT THE ARCHITECT"
          description="Within the ancient library of lore — the personal chronicle, scholastic pillars, and architectural philosophy of Chetan Kumar Verma."
        />

        {/* Centerpiece: Enormous Open Ancient Grimoire Book */}
        <div
          className={`relative mb-14 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
          }`}
        >
          {/* Grimoire Leather Exterior Frame */}
          <div
            className="relative rounded-3xl p-6 sm:p-8 md:p-12 border-2 border-gold/40"
            style={{
              background: 'radial-gradient(circle at center, rgba(37, 27, 58, 0.96), rgba(16, 19, 38, 0.98))',
              boxShadow: '0 0 60px rgba(119, 87, 168, 0.25), inset 0 0 40px rgba(197, 166, 106, 0.12)',
            }}
          >
            {/* Corner Filigree Ornaments */}
            <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-gold rounded-tl-xl" />
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold rounded-tr-xl" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold rounded-bl-xl" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-gold rounded-br-lg" />

            {/* Central Book Spine Ribbon */}
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/50 via-gold/25 to-black/50 pointer-events-none" />

            {/* Book Pages Container */}
            <div className="grid md:grid-cols-2 gap-8 md:gap-14 relative z-10">
              {/* Left Page — Personal Origin & Summary */}
              <div className="relative p-6 sm:p-8 rounded-xl bg-gradient-to-b from-[#1c152e]/90 to-[#120c22]/95 border border-gold/25">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-gold/20">
                  <div className="flex items-center gap-2">
                    <span className="text-gold text-lg select-none">📜</span>
                    <h3 className="font-cinzel text-lg sm:text-xl text-gold font-bold tracking-wide">
                      The Architect's Chronicle
                    </h3>
                  </div>
                  <span className="font-cinzel text-xs text-gold/70 px-2.5 py-0.5 rounded-full border border-gold/20 bg-gold/10">
                    Folio I
                  </span>
                </div>

                <p className="font-cormorant text-xl sm:text-2xl text-[#F1EBDD] leading-relaxed italic mb-5">
                  "{profile.summary}"
                </p>

                <p className="font-inter text-xs sm:text-sm text-secondary-text leading-relaxed mb-5">
                  {profile.tagline}. Dedicated to engineering scalable, high-performance web systems and leveraging modern web and Generative AI technologies to solve real-world problems. Regular participant in competitive algorithmic challenges on Codeforces and LeetCode.
                </p>

                {/* Core Arcana / Technology Profile Badges */}
                <div className="pt-4 border-t border-gold/15 mb-4">
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <Sparkles size={13} className="text-gold" />
                    <span className="font-cinzel text-[10px] uppercase tracking-widest text-gold/80">
                      Core Arcana & Technology Focus
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {profile.skills?.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-inter border transition-all ${
                          tech === 'Generative AI'
                            ? 'border-gold/60 bg-gold/15 text-gold font-medium shadow-[0_0_12px_rgba(198,166,106,0.3)]'
                            : 'border-accent/30 bg-[#151020]/80 text-[#F1EBDD] hover:border-gold/40'
                        }`}
                      >
                        {tech === 'Generative AI' ? '✨ Generative AI' : tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-inter text-gold/90 pt-3 border-t border-gold/15">
                  <Sparkles size={14} className="text-gold animate-pulse" />
                  <span>Where Clean Code Meets Pure Magic</span>
                </div>
              </div>

              {/* Right Page — Scholastic Pillars & Milestones */}
              <div className="relative p-6 sm:p-8 rounded-xl bg-gradient-to-b from-[#1c152e]/90 to-[#120c22]/95 border border-gold/25 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-gold/20">
                    <div className="flex items-center gap-2">
                      <Flame size={18} className="text-accent" />
                      <h3 className="font-cinzel text-lg sm:text-xl text-gold font-bold tracking-wide">
                        Scholastic Foundations
                      </h3>
                    </div>
                    <span className="font-cinzel text-xs text-gold/70 px-2.5 py-0.5 rounded-full border border-gold/20 bg-gold/10">
                      Folio II
                    </span>
                  </div>

                  <ul className="space-y-3.5 font-inter text-xs sm:text-sm text-secondary-text">
                    <li className="flex items-start gap-3">
                      <span className="text-gold mt-0.5">✦</span>
                      <div>
                        <strong className="text-gold block font-cinzel text-sm">Mirai School of Technology</strong>
                        B.Tech Computer Science & Engineering (AI & ML) (2025–2029)
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold mt-0.5">✦</span>
                      <div>
                        <strong className="text-gold block font-cinzel text-sm">Full-Stack & Generative AI</strong>
                        Production-grade React, Node.js, Express, MongoDB Atlas, Generative AI workflows, and RESTful architectures
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold mt-0.5">✦</span>
                      <div>
                        <strong className="text-gold block font-cinzel text-sm">Global Open-Source Contributor</strong>
                        Selected for GirlScript Summer of Code (GSSoC) 2026 with multiple merged contributions
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold mt-0.5">✦</span>
                      <div>
                        <strong className="text-gold block font-cinzel text-sm">Intellectual Property</strong>
                        Patent filed for Vista AI — assistive smart navigation for the visually impaired
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-gold/15 flex items-center justify-between text-xs text-secondary-text">
                  <span>Author: <strong className="text-text">{profile.name}</strong></span>
                  <span className="text-magical-glow font-cinzel">Ghaziabad, UP, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Shelf: 4 Interactive Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {libraryPillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`group p-6 rounded-2xl border border-gold/20 hover:border-gold/60 transition-all duration-500 cursor-hover hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: `${300 + i * 120}ms`,
                  background: 'radial-gradient(circle at top left, rgba(37, 27, 58, 0.85), rgba(16, 19, 38, 0.95))',
                  boxShadow: '0 4px 20px rgba(16, 19, 38, 0.7)',
                }}
                onMouseEnter={() => magicalAudio.playWandChime()}
              >
                <div className="w-12 h-12 rounded-xl bg-accent/20 border border-accent/40 flex items-center justify-center mb-4 group-hover:bg-gold/20 group-hover:border-gold/60 group-hover:scale-110 transition-all shadow-[0_0_15px_rgba(119,87,168,0.3)]">
                  <Icon size={22} className="text-magical-glow group-hover:text-gold transition-colors" />
                </div>
                <h4 className="font-cinzel text-base text-gold font-bold mb-1">{pillar.title}</h4>
                <p className="font-inter text-xs font-medium text-magical-glow mb-2">{pillar.subtitle}</p>
                <p className="font-inter text-xs text-secondary-text/85 leading-relaxed mb-3">{pillar.description}</p>
                <p className="font-inter text-[11px] text-gold/70 pt-2 border-t border-gold/10">{pillar.institution}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}