import { useEffect, useRef, useState, useCallback } from 'react';
import { profile } from '../data/profile';
import MagicalButton from '../components/MagicalButton';
import { ChevronDown, Download, ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, tiltX: 0, tiltY: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);

  // Mouse parallax and 3D card tilt
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    const normX = (e.clientX / innerWidth) - 0.5;
    const normY = (e.clientY / innerHeight) - 0.5;
    setMousePos({
      x: normX * 20,
      y: normY * 20,
      tiltX: -normY * 12,
      tiltY: normX * 12,
    });
  }, []);

  useEffect(() => {
    setIsLoaded(true);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  const scrollToAbout = () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-12 md:py-20"
    >
      {/* Subtle atmospheric vignette framing to highlight the wizarding sky realm */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-primary-bg/85 via-transparent to-primary-bg/35" />

      {/* Main Hero Foreground Container */}
      <div
        className="relative z-30 max-w-4xl mx-auto px-6 flex flex-col items-center text-center transition-transform duration-200 ease-out"
        style={{
          transform: `translate3d(${mousePos.x * 0.25}px, ${mousePos.y * 0.25}px, 0)`,
        }}
      >
        {/* Subtle glassmorphic content backing for crystal-clear readability over dark magical dimension */}
        <div className="p-7 sm:p-10 md:p-12 rounded-3xl border border-gold/30 backdrop-blur-md bg-[#151020]/80 shadow-[0_0_50px_rgba(9,7,17,0.95),inset_0_0_25px_rgba(198,166,106,0.08)] flex flex-col items-center">
          
          {/* ========================================================
              MEDIUM-SIZED BALANCED PROFILE PORTRAIT (~170-190px desktop, ~140px mobile)
              CIRCULAR MAGICAL FRAME, COMPLETELY UNOBSTRUCTED
             ======================================================== */}
          <div className="relative mb-6 group" style={{ perspective: '1000px' }}>
            {/* Ambient Rune Halo behind portrait */}
            <div
              className="absolute -inset-4 md:-inset-5 rounded-full border border-gold/40 pointer-events-none -z-10 shadow-[0_0_30px_rgba(185,154,255,0.35)] animate-spin"
              style={{ animationDuration: '45s' }}
            >
              {['✦', '◈', '✧', '⊛', '⌘', '☽'].map((sym, i) => (
                <span
                  key={i}
                  className="absolute text-gold/75 text-[10px] font-cinzel select-none"
                  style={{
                    top: `${50 - 48 * Math.cos((i * Math.PI) / 3)}%`,
                    left: `${50 + 48 * Math.sin((i * Math.PI) / 3)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {sym}
                </span>
              ))}
            </div>

            {/* Lavender Outer Ring */}
            <div
              className="absolute -inset-7 md:-inset-8 rounded-full border border-accent/25 pointer-events-none -z-10 animate-spin"
              style={{ animationDuration: '60s', animationDirection: 'reverse' }}
            />

            {/* 3D Depth Portrait Vessel: Exactly 140px on mobile, 180px on desktop */}
            <div
              ref={portraitRef}
              className={`relative rounded-full p-2 transition-all duration-700 ${
                isLoaded ? 'opacity-100 scale-100 shadow-[0_0_40px_rgba(128,84,214,0.45)]' : 'opacity-0 scale-95'
              }`}
              style={{
                background: 'linear-gradient(135deg, rgba(198,166,106,0.4), rgba(128,84,214,0.45), rgba(30,27,75,0.9))',
                transform: `rotateX(${mousePos.tiltX}deg) rotateY(${mousePos.tiltY}deg)`,
                transformStyle: 'preserve-3d',
                transition: 'transform 0.15s ease-out',
              }}
            >
              {/* Profile Image Frame: 140px mobile (w-36 h-36), 180px desktop (w-44 h-44 sm:w-48 sm:h-48) */}
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full overflow-hidden bg-secondary-bg border-2 border-gold/60 shadow-inner">
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top filter contrast-[1.08] saturate-[1.05] transition-transform duration-500 group-hover:scale-105"
                  style={{
                    transform: `translate3d(${mousePos.x * 0.08}px, ${mousePos.y * 0.08}px, 10px)`,
                  }}
                />
                {/* Subtle bottom edge rim glow */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-primary-bg/50 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* ========================================================
              HERO TYPOGRAPHY & PROFESSIONAL IDENTITY
             ======================================================== */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-accent/40 bg-accent/15 mb-3 text-magical-glow font-inter text-xs tracking-[0.3em] uppercase">
            <Sparkles size={12} className="text-gold animate-pulse" />
            <span>The Wizard Behind The Code</span>
            <Sparkles size={12} className="text-gold animate-pulse" />
          </div>

          <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gold font-bold tracking-[0.1em] mb-3 text-gold-glow">
            {profile.name.toUpperCase()}
          </h1>

          <p className="font-inter text-sm sm:text-base md:text-lg text-magical-glow font-medium tracking-wide mb-3">
            Developer | AI & ML Enthusiast | Full-Stack Builder
          </p>

          <p className="font-cormorant text-base sm:text-lg md:text-xl text-secondary-text max-w-2xl mx-auto italic leading-relaxed mb-7">
            "{profile.summary}"
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <MagicalButton onClick={scrollToAbout} variant="primary">
              <Sparkles size={15} />
              ABOUT ME
            </MagicalButton>

            <MagicalButton
              href={profile.resumeFile}
              download="Chetan_Kumar_Verma_Resume.pdf"
              variant="gold"
            >
              <Download size={15} />
              DOWNLOAD RESUME
            </MagicalButton>

            <MagicalButton onClick={scrollToProjects} variant="secondary">
              <ArrowRight size={15} />
              EXPLORE MY WORK
            </MagicalButton>
          </div>
        </div>
      </div>

      {/* Cinematic scroll down cue */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <button
          onClick={scrollToAbout}
          className="flex flex-col items-center gap-1 text-secondary-text/60 hover:text-magical-glow transition-colors cursor-hover"
          aria-label="Scroll down"
        >
          <span className="font-inter text-[10px] tracking-[0.25em] uppercase text-gold/70">Scroll Into The Archive</span>
          <ChevronDown size={18} />
        </button>
      </div>
    </section>
  );
}
