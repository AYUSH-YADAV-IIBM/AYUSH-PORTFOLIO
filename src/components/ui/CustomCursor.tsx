import React, { useEffect, useRef, useState } from 'react';

/**
 * Luxury-tech subtle custom cursor for desktop fine-pointer devices.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export const CustomCursor: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      setVisible(true);

      const el = e.target as HTMLElement | null;
      const interactive = el?.closest('a, button, input, textarea, [role="button"]');
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.16;
      current.current.y += (target.current.y - current.current.y) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border transition-[width,height,opacity,border-color,background-color] duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          hovering
            ? 'h-11 w-11 border-sky-400/75 bg-sky-400/10'
            : 'h-7 w-7 border-white/35 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_#38bdf8] transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
