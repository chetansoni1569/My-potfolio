import { useEffect, useRef } from 'react';

/**
 * High-performance, zero-lag Custom Cursor
 * - Zero dynamic DOM allocation during mouse movement (prevents GC pauses)
 * - Direct translate3d GPU transforms for immediate 1:1 hardware tracking
 * - Smooth trailing aura using lerp inside requestAnimationFrame
 * - Clean enchanted color palette (#C5A66A gold and #B9A4E8 lavender)
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let glowX = -100;
    let glowY = -100;
    let isHovering = false;
    let isClicking = false;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Direct GPU transform on primary dot - ZERO frame latency
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0) scale(${
          isClicking ? 0.6 : isHovering ? 1.4 : 1
        })`;
      }
    };

    const onMouseDown = () => {
      isClicking = true;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0) scale(0.6)`;
      }
    };

    const onMouseUp = () => {
      isClicking = false;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0) scale(${
          isHovering ? 1.4 : 1
        })`;
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [role="button"], input, textarea, select, .cursor-hover');
      if (interactive) {
        isHovering = true;
        if (dotRef.current) {
          dotRef.current.style.backgroundColor = '#C5A66A';
          dotRef.current.style.boxShadow = '0 0 12px rgba(197, 166, 106, 0.9)';
        }
        if (glowRef.current) {
          glowRef.current.style.borderColor = 'rgba(197, 166, 106, 0.6)';
          glowRef.current.style.background = 'radial-gradient(circle, rgba(197, 166, 106, 0.25), transparent 70%)';
        }
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [role="button"], input, textarea, select, .cursor-hover');
      if (interactive) {
        isHovering = false;
        if (dotRef.current) {
          dotRef.current.style.backgroundColor = '#B9A4E8';
          dotRef.current.style.boxShadow = '0 0 10px rgba(185, 164, 232, 0.8)';
        }
        if (glowRef.current) {
          glowRef.current.style.borderColor = 'rgba(185, 164, 232, 0.35)';
          glowRef.current.style.background = 'radial-gradient(circle, rgba(119, 87, 168, 0.2), transparent 70%)';
        }
      }
    };

    // Smooth aura lerp loop without any DOM node creation or garbage collection
    const animate = () => {
      // Lerp follow with fast responsiveness
      glowX += (mouseX - glowX) * 0.35;
      glowY += (mouseY - glowY) * 0.35;

      if (glowRef.current) {
        const size = isHovering ? 36 : 24;
        const offset = size / 2;
        glowRef.current.style.transform = `translate3d(${glowX - offset}px, ${glowY - offset}px, 0) scale(${
          isHovering ? 1.3 : 1
        })`;
      }

      animId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });
    animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {/* Outer subtle enchanted halo aura */}
      <div
        ref={glowRef}
        className="fixed pointer-events-none z-[9998] rounded-full border border-[#B9A4E8]/40"
        style={{
          width: 24,
          height: 24,
          background: 'radial-gradient(circle, rgba(119, 87, 168, 0.2), transparent 70%)',
          willChange: 'transform',
          left: 0,
          top: 0,
          transition: 'border-color 0.2s, background 0.2s',
        }}
      />

      {/* Primary pointer crystal dot (instant GPU-transform) */}
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[9999] rounded-full"
        style={{
          width: 8,
          height: 8,
          backgroundColor: '#B9A4E8',
          boxShadow: '0 0 10px rgba(185, 164, 232, 0.8)',
          willChange: 'transform',
          left: 0,
          top: 0,
        }}
      />
    </>
  );
}
