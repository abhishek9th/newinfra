import { useEffect, useRef } from 'react';

const SPOTLIGHT_SIZE = 420;
const HALO_SCALE = 1.35;
const SPOTLIGHT_OFFSET = SPOTLIGHT_SIZE / 2;
const HALO_OFFSET = (SPOTLIGHT_SIZE * HALO_SCALE) / 2;
const SPOTLIGHT_OPACITY = 0.055;
const LERP_FACTOR = 0.075;

export default function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>();
  const targetRef = useRef({ x: -9999, y: -9999 });
  const currentRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (prefersReducedMotion || !hasFinePointer) return;

    const element = spotlightRef.current;
    const halo = haloRef.current;
    if (!element || !halo) return;

    const applyPosition = () => {
      const { x: tx, y: ty } = targetRef.current;
      const { x: cx, y: cy } = currentRef.current;

      currentRef.current = {
        x: cx + (tx - cx) * LERP_FACTOR,
        y: cy + (ty - cy) * LERP_FACTOR,
      };

      const { x, y } = currentRef.current;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      halo.style.transform = `translate3d(${x - (HALO_OFFSET - SPOTLIGHT_OFFSET)}px, ${y - (HALO_OFFSET - SPOTLIGHT_OFFSET)}px, 0)`;

      frameRef.current = requestAnimationFrame(applyPosition);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetRef.current = {
        x: event.clientX - SPOTLIGHT_OFFSET,
        y: event.clientY - SPOTLIGHT_OFFSET,
      };

      if (frameRef.current === undefined) {
        frameRef.current = requestAnimationFrame(applyPosition);
      }
    };

    const showSpotlight = () => {
      element.style.opacity = String(SPOTLIGHT_OPACITY);
      halo.style.opacity = '0.028';
    };

    const hideSpotlight = () => {
      element.style.opacity = '0';
      halo.style.opacity = '0';
    };

    showSpotlight();
    frameRef.current = requestAnimationFrame(applyPosition);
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
    <>
      <div
        ref={haloRef}
        className="cursor-spotlight-halo pointer-events-none fixed left-0 top-0 z-[24]"
        style={{ width: SPOTLIGHT_SIZE * 1.35, height: SPOTLIGHT_SIZE * 1.35, opacity: 0 }}
        aria-hidden="true"
      />
      <div
        ref={spotlightRef}
        className="cursor-spotlight pointer-events-none fixed left-0 top-0 z-[25]"
        style={{ width: SPOTLIGHT_SIZE, height: SPOTLIGHT_SIZE, opacity: 0 }}
        aria-hidden="true"
      />
    </>
  );
}
