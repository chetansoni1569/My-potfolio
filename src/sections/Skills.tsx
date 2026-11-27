import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { skillCategories, type Skill } from '../data/skills';
import { magicalAudio } from '../components/SoundToggle';
import { Sparkles, Workflow } from 'lucide-react';

// Official technology CDN logos
const techLogos: Record<string, string> = {
  c: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',
  cpp: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
  python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  javascript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  react: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  html: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  css: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  ejs: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  nodejs: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  express: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  mongodb: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  firebase: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  supabase: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
  git: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  github: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  vscode: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
  androidstudio: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg',
  vercel: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
  render: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
};

function ArtifactIconFallback({ icon, color }: { icon: string; color: string }) {
  if (icon === 'api') return <Workflow size={26} style={{ color }} />;
  return <Sparkles size={24} style={{ color }} />;
}

/**
 * Chamber of Magic Enchanted Artifact Card
 * Each technology has distinct artifact framing based on its magical classification:
 * - Programming Languages: Circular runic medallion pedestal
 * - Frontend: Orbital spell-circle ring
 * - Backend: Mechanical brass relic mechanism
 * - AI & ML: Holographic neural prism
 * - Databases: Octagonal crystal storage orb
 * - Tools: Ancient astrolabe instrument
 */
function MagicalArtifactCard({
  skill,
  index,
  isVisible,
}: {
  skill: Skill;
  index: number;
  isVisible: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const logoUrl = techLogos[skill.icon];

  const handleMouseEnter = () => {
    setIsHovered(true);
    magicalAudio.playWandChime();
  };

  return (
    <div
      className={`group relative flex flex-col items-center justify-between p-4 sm:p-5 rounded-2xl transition-all duration-500 cursor-hover border ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
      } ${
        isHovered
          ? '-translate-y-2.5 scale-105 border-gold/70 shadow-[0_0_35px_rgba(197,166,106,0.35),0_0_15px_rgba(185,164,232,0.3)]'
          : 'border-gold/20 hover:border-accent/50 shadow-[0_4px_20px_rgba(14,19,38,0.7)]'
      }`}
      style={{
        transitionDelay: `${(index % 8) * 45}ms`,
        background: isHovered
          ? 'radial-gradient(circle at center, rgba(37, 27, 58, 0.95), rgba(16, 19, 38, 0.98))'
          : 'radial-gradient(circle at center, rgba(26, 20, 42, 0.75), rgba(14, 19, 38, 0.88))',
        perspective: '1000px',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ========================================================
          DISTINCT ENCHANTED ARTIFACT PEDESTAL FRAMING
         ======================================================== */}
      {/* 1. Ancient Runic Corner Filigrees */}
      <div className="absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-gold/40 group-hover:border-gold transition-colors" />
      <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t border-r border-gold/40 group-hover:border-gold transition-colors" />
      <div className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b border-l border-gold/40 group-hover:border-gold transition-colors" />
      <div className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-gold/40 group-hover:border-gold transition-colors" />

      {/* Top Header: Ancient Elder Futhark Rune Tag */}
      <div className="w-full flex items-center justify-between text-[10px] text-gold/70 font-cinzel mb-2 select-none">
        <span className="opacity-60">{skill.rune}</span>
        <span className="uppercase tracking-widest text-[8px] text-secondary-text/80 group-hover:text-gold transition-colors">
          {skill.category}
        </span>
        <span className="opacity-60">{skill.rune}</span>
      </div>

      {/* Artifact Reliquary Core with Glowing Logo */}
      <div className="relative my-2 w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center">
        {/* Artifact Aura Halo */}
        <div
          className={`absolute -inset-1 rounded-full transition-all duration-500 blur-md pointer-events-none ${
            isHovered ? 'opacity-80 scale-125' : 'opacity-25 scale-100'
          }`}
          style={{ background: skill.glowColor }}
        />

        {/* Category-Specific Artifact Ornamentation */}
        {skill.artifactType === 'spell-circle' && (
          <div
            className={`absolute inset-0 rounded-full border border-dashed border-teal/40 pointer-events-none transition-transform duration-1000 ${
              isHovered ? 'rotate-180 scale-110 border-teal' : 'rotate-0'
            }`}
          />
        )}
        {skill.artifactType === 'crystal-orb' && (
          <div
            className={`absolute inset-0 rounded-xl border border-accent/40 rotate-45 pointer-events-none transition-all duration-500 ${
              isHovered ? 'rotate-90 scale-110 border-accent' : ''
            }`}
          />
        )}
        {skill.artifactType === 'relic-gear' && (
          <div
            className={`absolute inset-0 rounded-full border border-gold/30 pointer-events-none transition-transform duration-700 ${
              isHovered ? 'rotate-90 scale-110 border-gold/70' : ''
            }`}
          />
        )}
        {skill.artifactType === 'hologram-prism' && (
          <div
            className={`absolute inset-0 rounded-lg border border-purple-400/30 rotate-12 pointer-events-none transition-transform duration-700 ${
              isHovered ? '-rotate-12 scale-110 border-purple-400/70' : ''
            }`}
          />
        )}

        {/* Primary Official Logo or Arcane Glyph */}
        <div
          className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-115"
          style={{
            transform: isHovered ? 'translateZ(20px) rotateY(10deg)' : 'translateZ(0px)',
            transformStyle: 'preserve-3d',
          }}
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={skill.name}
              className="w-10 h-10 object-contain filter drop-shadow-[0_0_8px_rgba(185,164,232,0.4)] group-hover:drop-shadow-[0_0_14px_rgba(197,166,106,0.8)] transition-all"
              loading="lazy"
              style={{
                filter: ['express', 'github', 'vercel'].includes(skill.icon) ? 'invert(1)' : undefined,
              }}
            />
          ) : (
            <ArtifactIconFallback icon={skill.icon} color={skill.glowColor} />
          )}
        </div>
      </div>

      {/* Artifact Title & Inscribed Lore */}
      <div className="w-full text-center mt-2 flex flex-col items-center">
        <h4 className="font-cinzel text-xs sm:text-sm font-bold text-text group-hover:text-gold transition-colors tracking-wide">
          {skill.name}
        </h4>
        <p className="font-inter text-[10px] text-secondary-text/80 line-clamp-1 mt-0.5 group-hover:text-[#F1EBDD] transition-colors">
          {skill.lore}
        </p>
      </div>

      {/* Floating Sparkle on Hover */}
      {isHovered && (
        <span className="absolute -top-1 -right-1 text-gold text-xs animate-ping select-none">
          ✦
        </span>
      )}
    </div>
  );
}

export default function Skills() {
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
    <section id="skills" ref={sectionRef} className="section-container relative">
      {/* ========================================================
          ENVIRONMENT: THE CHAMBER OF MAGIC
          Ancient stone vaults, floating runic rings, suspended candlelight
         ======================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Arcane Archway Silhouette */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[900px] h-36 rounded-b-full border-b-2 border-gold/20 opacity-30" />
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[1050px] h-48 rounded-b-full border-b border-accent/20 opacity-20" />

        {/* Ambient Royal Purple & Golden Chamber Light Spill */}
        <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-gradient-radial from-accent/15 via-transparent to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-[550px] h-[550px] bg-gradient-radial from-gold/15 via-transparent to-transparent blur-3xl pointer-events-none" />

        {/* Hovering Arcane Spell Glyphs */}
        {['⚡', '🔮', '✨', '📜', '⚔️', '🗝️'].map((glyph, i) => (
          <div
            key={i}
            className="absolute text-2xl md:text-3xl opacity-15 animate-float select-none"
            style={{
              left: `${6 + i * 16}%`,
              top: `${12 + (i % 2) * 65}%`,
              animationDelay: `${i * 1.4}s`,
              animationDuration: `${7 + i * 1.2}s`,
            }}
          >
            {glyph}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionTitle
          subtitle="The Chamber of Magic"
          title="TECHNICAL ARSENAL"
          description="Every technology forged as an enchanted artifact — verified programming emblems, orbital spell circles, mechanical relics, and crystal storage orbs."
        />

        <div className="space-y-12 md:space-y-16">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${catIndex * 120}ms` }}
            >
              {/* Category Header with Inscribed Filigree Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-3 border-b border-gold/25">
                <div className="flex items-center gap-3">
                  <span className="text-xl sm:text-2xl p-2 rounded-xl bg-gold/15 border border-gold/30 shadow-[0_0_15px_rgba(197,166,106,0.3)]">
                    {category.icon}
                  </span>
                  <div>
                    <h3 className="font-cinzel text-lg sm:text-xl text-gold font-bold tracking-wider">
                      {category.title.toUpperCase()}
                    </h3>
                    <p className="font-inter text-xs text-secondary-text hidden sm:block">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <span className="font-cinzel text-[10px] uppercase tracking-widest text-gold/70 px-2.5 py-1 rounded-full border border-gold/20 bg-[#101326]/60">
                    {category.skills.length} Artifacts
                  </span>
                </div>
              </div>

              {/* Symmetrical Grid of Magical Artifact Cards */}
              <div
                className={`grid grid-cols-2 gap-3.5 sm:gap-4 md:gap-5 ${
                  category.skills.length === 3
                    ? 'sm:grid-cols-3 max-w-4xl'
                    : 'sm:grid-cols-3 md:grid-cols-4'
                }`}
              >
                {category.skills.map((skill, skillIndex) => (
                  <MagicalArtifactCard
                    key={skill.name}
                    skill={skill}
                    index={catIndex * 4 + skillIndex}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}