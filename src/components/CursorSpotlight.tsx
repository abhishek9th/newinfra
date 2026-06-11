import { useEffect, useRef } from 'react';

const SPOTLIGHT_SIZE = 250;
const SPOTLIGHT_OFFSET = SPOTLIGHT_SIZE / 2;

export default function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>();
  const positionRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (prefersReducedMotion || !hasFinePointer) return;

    const element = spotlightRef.current;
    if (!element) return;

    const applyPosition = () => {
      const { x, y } = positionRef.current;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frameRef.current = undefined;
    };

    const handlePointerMove = (event: PointerEvent) => {
      positionRef.current = {
        x: event.clientX - SPOTLIGHT_OFFSET,
        y: event.clientY - SPOTLIGHT_OFFSET,
      };

      if (frameRef.current === undefined) {
        frameRef.current = requestAnimationFrame(applyPosition);
      }
    };

    const showSpotlight = () => {
      element.style.opacity = '1';
    };

    const hideSpotlight = () => {
      element.style.opacity = '0';
    };

    showSpotlight();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', hideSpotlight, { passive: true });
    window.addEventListener('pointerenter', showSpotlight, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', hideSpotlight);
      window.removeEventListener('pointerenter', showSpotlight);
      if (frameRef.current !== undefined) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="cursor-spotlight pointer-events-none fixed left-0 top-0 z-[25] opacity-0"
      style={{ width: SPOTLIGHT_SIZE, height: SPOTLIGHT_SIZE }}
      aria-hidden="true"
    />
  );
}
