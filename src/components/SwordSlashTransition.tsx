import { useEffect, useRef, useState } from 'react';

/**
 * Elegant Magical Runic Divider
 * Subtle enchanted slice with glowing runic core & sparks
 */
export default function SwordSlashTransition() {
  const [slashed, setSlashed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSlashed(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-24 md:h-32 overflow-hidden pointer-events-none flex items-center justify-center my-2"
    >
      {/* Subtle Magical Slice Line */}
      <div
        className={`absolute w-[90%] md:w-[75%] h-[1.5px] transition-all duration-1000 ease-out origin-center ${
          slashed ? 'scale-x-100 opacity-80' : 'scale-x-0 opacity-0'
        }`}
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(198,166,106,0.3) 20%, rgba(185,154,255,0.9) 50%, rgba(198,166,106,0.3) 80%, transparent)',
          boxShadow: '0 0 15px rgba(185, 154, 255, 0.6), 0 0 30px rgba(198, 166, 106, 0.3)',
        }}
      />

      {/* Sparks along the slice */}
      {slashed && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-gold animate-ping"
              style={{
                left: `${20 + i * 5}%`,
                top: `${48 + (i % 2 === 0 ? -4 : 4)}%`,
                animationDelay: `${i * 0.05}s`,
                animationDuration: '1.2s',
              }}
            />
          ))}
        </div>
      )}

      {/* Central Mystical Rune Core */}
      <div
        className={`relative z-20 w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center bg-[#151020] transition-all duration-700 ${
          slashed ? 'scale-100 opacity-100 shadow-[0_0_20px_rgba(198,166,106,0.4)]' : 'scale-0 opacity-0'
        }`}
      >
        <span className="text-gold text-xs">✦</span>
      </div>
    </div>
  );
}
