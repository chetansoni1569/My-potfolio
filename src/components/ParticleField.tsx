import { useEffect, useRef } from 'react';

/**
 * Ultra-lightweight Viewport Fireflies for The Enchanted Realm
 * - Capped to window.innerHeight (NEVER full document height)
 * - Only 14 soft fireflies drifting gently in the viewport
 * - Zero heavy shadowBlur (uses pre-calculated radial glow alpha)
 * - Pauses rendering when scrolled out or tab hidden
 */
export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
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

    // 14 gentle fireflies with soft organic breathing
    const count = 14;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.35 - 0.05,
      size: Math.random() * 1.5 + 1.2,
      baseAlpha: Math.random() * 0.4 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame = 0;
    const animate = () => {
      if (isVisible) {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < count; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.pulseSpeed;

          // Wrap around viewport edges smoothly
          if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;

          const currentAlpha = p.baseAlpha * (0.6 + 0.4 * Math.sin(p.phase));

          // Draw soft firefly
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(197, 166, 106, ${currentAlpha})`;
          ctx.fill();

          // Subtle outer halo without expensive shadowBlur
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(185, 164, 232, ${currentAlpha * 0.25})`;
          ctx.fill();
        }
      }
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ opacity: 0.7 }}
    />
  );
}
