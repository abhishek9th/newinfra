import { useEffect, useRef, type RefObject } from 'react';

const BG_MAX_X = 10;
const BG_MAX_Y = 7;
const FG_MAX_X = 18;
const FG_MAX_Y = 12;
const LERP = 0.055;
const EPSILON = 0.0008;

interface UseHeroParallaxOptions {
  enabled?: boolean;
}

export function useHeroParallax(
  sectionRef: RefObject<HTMLElement | null>,
  backgroundRef: RefObject<HTMLDivElement | null>,
  foregroundRef: RefObject<HTMLDivElement | null>,
  { enabled = true }: UseHeroParallaxOptions = {},
) {
  const frameRef = useRef<number>();
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !hasFinePointer) return;

    const section = sectionRef.current;
    const background = backgroundRef.current;
    const foreground = foregroundRef.current;
    if (!section || !background || !foreground) return;

    const scheduleFrame = () => {
      if (frameRef.current === undefined) {
        frameRef.current = requestAnimationFrame(apply);
      }
    };

    const apply = () => {
      frameRef.current = undefined;
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;

      if (Math.abs(dx) <= EPSILON && Math.abs(dy) <= EPSILON) {
        return;
      }

      currentRef.current.x += dx * LERP;
      currentRef.current.y += dy * LERP;

      const { x, y } = currentRef.current;
      background.style.transform = `translate3d(${x * BG_MAX_X}px, ${y * BG_MAX_Y}px, 0)`;
      foreground.style.transform = `translate3d(${x * FG_MAX_X}px, ${y * FG_MAX_Y}px, 0)`;

      scheduleFrame();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      targetRef.current = {
        x: Math.max(-0.5, Math.min(0.5, nx * 2)),
        y: Math.max(-0.5, Math.min(0.5, ny * 2)),
      };
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      targetRef.current = { x: 0, y: 0 };
      scheduleFrame();
    };
    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      if (frameRef.current !== undefined) {
        cancelAnimationFrame(frameRef.current);
      }
      background.style.transform = '';
      foreground.style.transform = '';
    };
  }, [enabled, sectionRef, backgroundRef, foregroundRef]);
}
