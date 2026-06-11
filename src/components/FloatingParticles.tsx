import { useMemo } from 'react';

const PARTICLE_COUNT = 15;

interface Particle {
  id: number;
  left: number;
  top: number;
  size: number;
  opacity: number;
  duration: number;
  driftX: number;
  driftY: number;
  delay: number;
  blur: number;
}

function createParticles(): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }, (_, id) => ({
    id,
    left: 4 + Math.random() * 92,
    top: 3 + Math.random() * 94,
    size: 1 + Math.random() * 2.5,
    opacity: 0.06 + Math.random() * 0.12,
    duration: 32 + Math.random() * 18,
    driftX: -10 + Math.random() * 20,
    driftY: -16 + Math.random() * 32,
    delay: -(Math.random() * 40),
    blur: Math.random() > 0.65 ? 1.5 : 0,
  }));
}

export default function FloatingParticles() {
  const particles = useMemo(() => createParticles(), []);

  return (
    <div
      className="luxury-particles pointer-events-none fixed inset-0 z-[20] overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="luxury-particle"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            filter: particle.blur ? `blur(${particle.blur}px)` : undefined,
            ['--drift-x' as string]: `${particle.driftX}px`,
            ['--drift-y' as string]: `${particle.driftY}px`,
            ['--duration' as string]: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
