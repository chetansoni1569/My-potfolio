import { useEffect, useState } from 'react';

export default function ScrollIndicator() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Subtle top progress line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-primary-bg/50">
        <div
          className="h-full bg-gradient-to-r from-accent via-magical-glow to-gold transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Very discreet corner scroll depth hint */}
      <div className="fixed top-5 left-6 z-40 pointer-events-none hidden md:flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        <span className="font-cinzel text-[10px] tracking-[0.25em] text-gold/60 uppercase">
          The Wizard's Archive
        </span>
      </div>
    </>
  );
}
