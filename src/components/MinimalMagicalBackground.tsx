import { useEffect, useRef, useState, memo } from 'react';

/**
 * Minimal Dark Magical Fantasy Background
 * - Clean charcoal-black and dark purple palette (#090711, #151020, #241438)
 * - Soft moving ethereal purple mist (CSS GPU-accelerated)
 * - Faint slowly rotating magical spell circles & sacred geometry
 * - Small floating magical runes drifting at different 3D depth layers
 * - Subtle glowing purple orbs with gentle ambient breathing
 * - Minimal particle canvas: tiny golden sparks, soft lavender motes & rare light trails
 * - Featherweight 60fps performance, zero heavy 3D geometry
 */
function MinimalMagicalBackground() {
  const [parallax, setParallax] = useState({ x: 0, y: 0, scrollY: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Parallax tracking with gentle damping
  useEffect(() => {
    let ticking = false;
    let targetX = 0;
    let targetY = 0;
    let targetScroll = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetX = (e.clientX / innerWidth - 0.5) * 30;
      targetY = (e.clientY / innerHeight - 0.5) * 30;
      requestTick();
    };

    const handleScroll = () => {
      targetScroll = window.scrollY;
      requestTick();
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setParallax({
            x: targetX,
            y: targetY,
            scrollY: targetScroll,
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Lightweight particle canvas: ~20 tiny sparks & lavender motes + rare light trail
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let isVisible = true;

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // 14 Tiny golden sparks and 8 soft purple motes
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      pulseSpeed: number;
      phase: number;
      color: 'gold' | 'lavender';
    }

    const particles: Particle[] = [
      ...Array.from({ length: 14 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -Math.random() * 0.35 - 0.1,
        size: Math.random() * 1.4 + 0.8,
        alpha: Math.random() * 0.45 + 0.25,
        pulseSpeed: Math.random() * 0.02 + 0.015,
        phase: Math.random() * Math.PI * 2,
        color: 'gold' as const,
      })),
      ...Array.from({ length: 8 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.25 - 0.05,
        size: Math.random() * 2.0 + 1.2,
        alpha: Math.random() * 0.3 + 0.15,
        pulseSpeed: Math.random() * 0.015 + 0.01,
        phase: Math.random() * Math.PI * 2,
        color: 'lavender' as const,
      })),
    ];

    // Occasional subtle light trail
    let streak: {
      x: number;
      y: number;
      length: number;
      angle: number;
      speed: number;
      alpha: number;
      active: boolean;
    } = { x: 0, y: 0, length: 0, angle: 0, speed: 0, alpha: 0, active: false };

    let streakCooldown = 300 + Math.random() * 400;

    const render = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw floating particles
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.pulseSpeed;

          // Wrap edges
          if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;

          const currentAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

          if (p.color === 'gold') {
            ctx.fillStyle = `rgba(198, 166, 106, ${currentAlpha})`;
            ctx.fill();
            // Subtle corona
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(198, 166, 106, ${currentAlpha * 0.18})`;
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(185, 154, 255, ${currentAlpha})`;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(128, 84, 214, ${currentAlpha * 0.15})`;
            ctx.fill();
          }
        }

        // Handle occasional mysterious light streak (very subtle, non-intrusive)
        streakCooldown--;
        if (streakCooldown <= 0 && !streak.active) {
          streak = {
            x: Math.random() * (canvas.width * 0.7) + canvas.width * 0.1,
            y: Math.random() * (canvas.height * 0.4),
            length: 80 + Math.random() * 60,
            angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
            speed: 5 + Math.random() * 4,
            alpha: 0.35,
            active: true,
          };
          streakCooldown = 500 + Math.random() * 600;
        }

        if (streak.active) {
          streak.x += Math.cos(streak.angle) * streak.speed;
          streak.y += Math.sin(streak.angle) * streak.speed;
          streak.alpha -= 0.007;

          if (streak.alpha > 0) {
            const tailX = streak.x - Math.cos(streak.angle) * streak.length;
            const tailY = streak.y - Math.sin(streak.angle) * streak.length;

            const grad = ctx.createLinearGradient(tailX, tailY, streak.x, streak.y);
            grad.addColorStop(0, 'rgba(185, 154, 255, 0)');
            grad.addColorStop(0.7, `rgba(185, 154, 255, ${streak.alpha * 0.5})`);
            grad.addColorStop(1, `rgba(198, 166, 106, ${streak.alpha})`);

            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(streak.x, streak.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          } else {
            streak.active = false;
          }
        }
      }
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Ancient magical runes for gentle floating depth
  const runes = [
    { glyph: 'ᚠ', x: '8%', y: '18%', depth: 0.12, size: 'text-2xl', opacity: 0.22, delay: '0s' },
    { glyph: 'ᚦ', x: '92%', y: '24%', depth: 0.2, size: 'text-xl', opacity: 0.2, delay: '2s' },
    { glyph: 'ᚱ', x: '14%', y: '62%', depth: 0.15, size: 'text-2xl', opacity: 0.18, delay: '4s' },
    { glyph: 'ᛟ', x: '86%', y: '72%', depth: 0.25, size: 'text-3xl', opacity: 0.25, delay: '1s' },
    { glyph: 'ᛋ', x: '6%', y: '84%', depth: 0.1, size: 'text-lg', opacity: 0.15, delay: '3s' },
    { glyph: 'ᛉ', x: '90%', y: '48%', depth: 0.18, size: 'text-2xl', opacity: 0.2, delay: '5s' },
    { glyph: 'ᛗ', x: '4%', y: '42%', depth: 0.22, size: 'text-xl', opacity: 0.16, delay: '2.5s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#090711]">
      {/* 1. Deep charcoal-black base with subtle radial gradient foundation */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 80% at 50% 20%, #151020 0%, #090711 70%, #05040a 100%)',
        }}
      />

      {/* 2. Soft moving purple mist layers (Deep depth layer) */}
      <div
        className="absolute w-[800px] h-[800px] -top-40 -left-40 rounded-full animate-mist-1"
        style={{
          background:
            'radial-gradient(circle, rgba(36, 20, 56, 0.45) 0%, rgba(128, 84, 214, 0.08) 50%, transparent 70%)',
          filter: 'blur(80px)',
          transform: `translate3d(${parallax.x * 0.15}px, ${parallax.y * 0.15 - parallax.scrollY * 0.02}px, 0)`,
        }}
      />

      <div
        className="absolute w-[700px] h-[700px] -bottom-32 -right-32 rounded-full animate-mist-2"
        style={{
          background:
            'radial-gradient(circle, rgba(128, 84, 214, 0.18) 0%, rgba(36, 20, 56, 0.3) 45%, transparent 70%)',
          filter: 'blur(90px)',
          transform: `translate3d(${-parallax.x * 0.2}px, ${-parallax.y * 0.2 - parallax.scrollY * 0.03}px, 0)`,
        }}
      />

      {/* Center atmospheric deep purple veil */}
      <div
        className="absolute w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(36, 20, 56, 0.35) 0%, rgba(21, 16, 32, 0.2) 60%, transparent 80%)',
          filter: 'blur(100px)',
        }}
      />

      {/* 3. Subtle glowing purple & antique gold orbs (Midground depth) */}
      <div
        className="absolute top-[22%] right-[15%] w-32 h-32 rounded-full animate-pulse-glow"
        style={{
          background: 'radial-gradient(circle, rgba(185, 154, 255, 0.18) 0%, transparent 70%)',
          filter: 'blur(30px)',
          transform: `translate3d(${-parallax.x * 0.35}px, ${-parallax.y * 0.35 - parallax.scrollY * 0.04}px, 0)`,
        }}
      />

      <div
        className="absolute bottom-[28%] left-[12%] w-40 h-40 rounded-full animate-pulse-glow"
        style={{
          background: 'radial-gradient(circle, rgba(198, 166, 106, 0.12) 0%, transparent 70%)',
          filter: 'blur(35px)',
          animationDelay: '1.5s',
          transform: `translate3d(${parallax.x * 0.3}px, ${parallax.y * 0.3 - parallax.scrollY * 0.05}px, 0)`,
        }}
      />

      {/* 4. Faint slowly rotating magical spell circles (Very subtle, 0.12 - 0.16 opacity) */}
      {/* Spell Circle 1: Upper Right */}
      <div
        className="absolute -top-16 -right-16 w-96 h-96 sm:w-[480px] sm:h-[480px] opacity-15"
        style={{
          transform: `translate3d(${-parallax.x * 0.25}px, ${-parallax.y * 0.25 - parallax.scrollY * 0.03}px, 0)`,
        }}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full animate-spell-circle text-gold"
          fill="none"
          stroke="currentColor"
        >
          {/* Concentric rings */}
          <circle cx="200" cy="200" r="185" strokeWidth="1" strokeDasharray="4 6" opacity="0.6" />
          <circle cx="200" cy="200" r="165" strokeWidth="1.2" opacity="0.8" />
          <circle cx="200" cy="200" r="135" strokeWidth="0.8" strokeDasharray="8 8" opacity="0.5" />
          <circle cx="200" cy="200" r="105" strokeWidth="1" opacity="0.7" />
          <circle cx="200" cy="200" r="60" strokeWidth="0.8" strokeDasharray="2 4" opacity="0.5" />

          {/* Sacred geometry triangles / hexagram */}
          <polygon
            points="200,45 334,277 66,277"
            strokeWidth="0.8"
            opacity="0.4"
            className="text-magical-glow"
          />
          <polygon
            points="200,355 66,123 334,123"
            strokeWidth="0.8"
            opacity="0.4"
            className="text-magical-glow"
          />

          {/* Cross axes */}
          <line x1="200" y1="20" x2="200" y2="380" strokeWidth="0.5" opacity="0.3" />
          <line x1="20" y1="200" x2="380" y2="200" strokeWidth="0.5" opacity="0.3" />

          {/* Runic ticks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI) / 6;
            const x1 = 200 + 165 * Math.cos(angle);
            const y1 = 200 + 165 * Math.sin(angle);
            const x2 = 200 + 175 * Math.cos(angle);
            const y2 = 200 + 175 * Math.sin(angle);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1" opacity="0.7" />;
          })}
        </svg>
      </div>

      {/* Spell Circle 2: Lower Left (Counter-rotating, faint lavender) */}
      <div
        className="absolute -bottom-24 -left-24 w-80 h-80 sm:w-[420px] sm:h-[420px] opacity-12"
        style={{
          transform: `translate3d(${parallax.x * 0.25}px, ${parallax.y * 0.25 - parallax.scrollY * 0.035}px, 0)`,
        }}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full animate-spell-circle-reverse text-magical-glow"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="200" cy="200" r="175" strokeWidth="1" strokeDasharray="6 6" opacity="0.6" />
          <circle cx="200" cy="200" r="145" strokeWidth="1.2" opacity="0.7" />
          <circle cx="200" cy="200" r="95" strokeWidth="0.8" opacity="0.5" />
          <circle cx="200" cy="200" r="50" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

          {/* Square / diamond pattern */}
          <rect
            x="97"
            y="97"
            width="206"
            height="206"
            strokeWidth="0.8"
            opacity="0.4"
            className="text-gold"
          />
          <rect
            x="97"
            y="97"
            width="206"
            height="206"
            strokeWidth="0.8"
            opacity="0.3"
            transform="rotate(45 200 200)"
          />
        </svg>
      </div>

      {/* 5. Subtle Floating Ancient Magical Runes (3D Depth Planes) */}
      {runes.map((rune, idx) => (
        <div
          key={idx}
          className={`absolute select-none font-cinzel ${rune.size} animate-float-slow text-gold/70`}
          style={{
            left: rune.x,
            top: rune.y,
            opacity: rune.opacity,
            animationDelay: rune.delay,
            transform: `translate3d(${parallax.x * rune.depth * 1.5}px, ${
              parallax.y * rune.depth * 1.5 - (parallax.scrollY * rune.depth * 0.1)
            }px, 0)`,
            textShadow: '0 0 12px rgba(198, 166, 106, 0.4)',
            transition: 'transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
        >
          {rune.glyph}
        </div>
      ))}

      {/* 6. Lightweight 2D Particle Canvas: Tiny golden sparks, lavender motes & light trails */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* 7. Subtle vignette overlay to ensure text contrast and focus on content */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, transparent 40%, rgba(9, 7, 17, 0.5) 85%, #090711 100%)',
        }}
      />
    </div>
  );
}

export default memo(MinimalMagicalBackground);
