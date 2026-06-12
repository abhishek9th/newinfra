import { useMemo } from 'react';

const REFLECTION_COUNT = 5;

interface GoldReflection {
  id: number;
  left: number;
  top: number;
  width: number;
  height: number;
  opacity: number;
  blur: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  scale: number;
}

function createReflections(): GoldReflection[] {
  return Array.from({ length: REFLECTION_COUNT }, (_, id) => ({
    id,
    left: -15 + Math.random() * 95,
    top: -10 + Math.random() * 100,
    width: 280 + Math.random() * 380,
    height: 240 + Math.random() * 360,
    opacity: 0.038 + Math.random() * 0.022,
    blur: 72 + Math.random() * 56,
    duration: 75 + Math.random() * 55,
    delay: -(Math.random() * 60),
    driftX: -4 + Math.random() * 8,
    driftY: -5 + Math.random() * 10,
    scale: 0.92 + Math.random() * 0.16,
  }));
}

export default function GoldReflections() {
  const reflections = useMemo(() => createReflections(), []);

  return (
    <div
      className="gold-reflections pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      aria-hidden="true"
    >
      {reflections.map((shape) => (
        <div
          key={shape.id}
          className="gold-reflection"
          style={{
            left: `${shape.left}%`,
            top: `${shape.top}%`,
            width: `${shape.width}px`,
            height: `${shape.height}px`,
            opacity: shape.opacity,
            ['--reflection-blur' as string]: `${shape.blur}px`,
            ['--drift-x' as string]: `${shape.driftX}vw`,
            ['--drift-y' as string]: `${shape.driftY}vh`,
            ['--reflection-scale' as string]: shape.scale,
            ['--duration' as string]: `${shape.duration}s`,
            animationDelay: `${shape.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
