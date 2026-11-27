import { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'opening' | 'done'>('loading');

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setPhase('opening');
          setTimeout(() => {
            setPhase('done');
            setTimeout(onComplete, 800);
          }, 1200);
          return 100;
        }
        return prev + Math.random() * 8 + 2;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary-bg transition-opacity duration-1000 ${
        phase === 'done' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Magical symbols */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-accent/10 font-cinzel text-2xl animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            {['✦', '◈', '⬥', '✧', '⊛', '⟡', '⌘', '☽'][i % 8]}
          </div>
        ))}
      </div>

      {/* Floating book */}
      <div
        className={`relative mb-12 transition-all duration-1000 ${
          phase === 'opening' ? 'scale-110' : 'animate-float'
        }`}
      >
        <div className="relative w-32 h-40 md:w-40 md:h-48">
          {/* Book cover */}
          <div
            className="absolute inset-0 rounded-r-lg rounded-l-sm border-2 border-gold/40 transition-transform duration-1000 origin-left"
            style={{
              background: 'linear-gradient(135deg, #2d1b4e, #160D25)',
              boxShadow: '0 0 30px rgba(128,84,214,0.3), inset 0 0 20px rgba(185,154,255,0.1)',
              transform: phase === 'opening' ? 'rotateY(-60deg)' : undefined,
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-gold/30 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-gold text-4xl md:text-5xl animate-pulse-glow">✦</div>
            </div>
            <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-gold/40" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-gold/40" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-gold/40" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-gold/40" />
          </div>
          {/* Book pages */}
          <div
            className="absolute inset-y-1 right-1 left-4 rounded-r-sm"
            style={{
              background: 'linear-gradient(90deg, #d4c5a9, #F0E9DD, #d4c5a9)',
              boxShadow: 'inset 0 0 10px rgba(0,0,0,0.2)',
            }}
          />
        </div>

        {/* Orbiting particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-magical-glow"
            style={{
              left: '50%',
              top: '50%',
              opacity: 0.4 + Math.random() * 0.6,
              animation: `orbit ${3 + i * 0.3}s linear infinite`,
              transformOrigin: `0 ${60 + i * 5}px`,
            }}
          />
        ))}
      </div>

      <h1 className="font-cinzel text-2xl md:text-4xl text-gold tracking-[0.3em] mb-4 text-gold-glow">
        THE WIZARD'S ARCHIVE
      </h1>
      <p className="font-cormorant text-secondary-text text-lg md:text-xl italic mb-10">
        Preparing your magical experience...
      </p>

      {/* Progress bar */}
      <div className="w-64 md:w-80 h-1 bg-deep-violet rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300 ease-out"
          style={{
            width: `${Math.min(progress, 100)}%`,
            background: 'linear-gradient(90deg, #8054D6, #B99AFF, #C6A66A)',
            boxShadow: '0 0 10px rgba(185,154,255,0.5)',
          }}
        />
      </div>
      <p className="font-inter text-xs text-secondary-text mt-4 tracking-widest">
        {Math.min(Math.round(progress), 100)}%
      </p>

      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(0); }
          to { transform: rotate(360deg) translateX(0); }
        }
      `}</style>
    </div>
  );
}
