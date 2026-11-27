import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { projects } from '../data/projects';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { magicalAudio } from '../components/SoundToggle';

const techLogos: Record<string, string> = {
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  TypeScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  HTML: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  CSS: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Express.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  'MongoDB Atlas': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  Mongoose: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  EJS: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
};

function MagicalInventionCard({
  project,
  index,
  isVisible,
}: {
  project: (typeof projects)[0];
  index: number;
  isVisible: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    magicalAudio.playWandChime();
  };

  return (
    <div
      className={`group relative rounded-3xl border overflow-hidden transition-all duration-700 cursor-hover flex flex-col justify-between ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
      } ${
        isHovered
          ? 'border-gold -translate-y-3 shadow-[0_0_55px_rgba(197,166,106,0.35),0_0_20px_rgba(185,164,232,0.3)] scale-[1.02]'
          : 'border-gold/25 hover:border-gold/60 shadow-[0_4px_30px_rgba(16,19,38,0.8)]'
      }`}
      style={{
        transitionDelay: `${index * 160}ms`,
        background: 'radial-gradient(circle at top left, rgba(37, 27, 58, 0.94), rgba(16, 19, 38, 0.98))',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Holographic Beam */}
      <div className="h-1.5 w-full bg-gradient-to-r from-accent via-gold to-teal" />

      {/* Ancient Runic Workshop Corner Markers */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-gold/40 group-hover:border-gold transition-colors" />
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-gold/40 group-hover:border-gold transition-colors" />

      <div className="p-7 sm:p-8 flex flex-col justify-between h-full">
        <div>
          {/* Header with Invention Glyph, Title & Arrow */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3.5">
              {/* Floating Holographic Glyph Vessel */}
              <div className="w-13 h-13 rounded-2xl bg-gold/15 border border-gold/35 flex items-center justify-center text-3xl group-hover:scale-115 group-hover:rotate-6 transition-all shadow-[0_0_25px_rgba(197,166,106,0.35)]">
                {project.icon}
              </div>
              <div>
                <span className="font-cinzel text-[10px] uppercase tracking-widest text-gold/70 block">
                  Invention #{index + 1}
                </span>
                <h3 className="font-cinzel text-xl sm:text-2xl text-gold font-bold group-hover:text-gold-glow transition-colors">
                  {project.title}
                </h3>
                <p className="font-inter text-xs text-magical-glow font-medium mt-0.5">
                  {project.description}
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={22}
              className={`text-gold/40 transition-all duration-300 ${
                isHovered ? 'text-gold translate-x-1 -translate-y-1 scale-110' : ''
              }`}
            />
          </div>

          {/* Core Architectural Details */}
          <ul className="space-y-2.5 mb-6 pt-3 border-t border-gold/15">
            {project.details.map((detail, i) => (
              <li key={i} className="flex items-start gap-2.5 font-inter text-xs sm:text-sm text-secondary-text leading-relaxed">
                <span className="text-gold mt-1 shrink-0 text-xs select-none">✦</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          {/* Technology Stack Chips with Official Logos */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-inter border border-gold/25 text-[#F1EBDD] bg-gold/10 group-hover:border-gold/40 transition-colors"
              >
                {techLogos[tech] && (
                  <img
                    src={techLogos[tech]}
                    alt={tech}
                    className="w-3.5 h-3.5 object-contain"
                    loading="lazy"
                    style={{
                      filter: tech === 'Express.js' ? 'invert(1)' : undefined,
                    }}
                  />
                )}
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-3.5 border-t border-gold/15">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-cinzel font-bold tracking-wider text-[#101326] bg-gold hover:bg-[#d8b87a] shadow-[0_0_20px_rgba(197,166,106,0.4)] transition-all cursor-hover"
              >
                <ExternalLink size={13} />
                LAUNCH INVENTIVE PORTAL
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-cinzel font-bold tracking-wider text-gold hover:text-[#F1EBDD] border border-gold/35 hover:border-gold bg-[#101326]/70 transition-all cursor-hover"
              >
                <GithubIcon size={14} />
                SOURCE SCROLL
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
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
    <section id="projects" ref={sectionRef} className="section-container relative">
      {/* ========================================================
          ENVIRONMENT: THE MAGICAL INVENTION CHAMBER
          Floating crystals, ancient workbench borders, glowing portals
         ======================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Ambient Royal Purple & Mystical Teal Spills */}
        <div className="absolute top-1/4 -right-20 w-[550px] h-[550px] bg-gradient-radial from-accent/15 via-transparent to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -left-20 w-[550px] h-[550px] bg-gradient-radial from-teal/15 via-transparent to-transparent blur-3xl pointer-events-none" />

        {/* Floating Invention Artifact Symbols */}
        {['⚙️', '🔮', '✨', '⚡', '🗝️'].map((glyph, i) => (
          <div
            key={i}
            className="absolute text-3xl md:text-4xl opacity-15 animate-float select-none"
            style={{
              left: `${10 + i * 20}%`,
              top: `${14 + (i % 2) * 60}%`,
              animationDelay: `${i * 1.5}s`,
            }}
          >
            {glyph}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionTitle
          subtitle="The Magical Invention Chamber"
          title="FEATURED PROJECTS"
          description="Every project engineered as a unique magical invention — full-stack production systems, intelligent AI platforms, and real-time package tracking conduits."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 items-stretch">
          {projects.map((project, index) => (
            <MagicalInventionCard
              key={project.id}
              project={project}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}