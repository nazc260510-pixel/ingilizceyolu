import { useEffect, useRef } from 'react';

interface ConfettiCanvasProps {
  triggerKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  alpha: number;
  shape: 'rect' | 'circle';
}

const COLORS = ['#059669', '#0284C7', '#F59E0B', '#E11D48', '#4F46E5', '#10B981', '#F97316'];

export function ConfettiCanvas({ triggerKey }: ConfettiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey <= 0) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    const particles: Particle[] = Array.from({ length: 95 }, (_, idx) => {
      const fromLeft = idx % 2 === 0;
      return {
        x: fromLeft ? width * 0.2 + Math.random() * width * 0.2 : width * 0.6 + Math.random() * width * 0.2,
        y: height * 0.28 + Math.random() * 40,
        vx: (Math.random() - 0.5) * 11,
        vy: -7 - Math.random() * 8,
        size: 6 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.24,
        alpha: 1,
        shape: Math.random() > 0.35 ? 'rect' : 'circle',
      };
    });

    let raf = 0;
    let frames = 0;

    const tick = () => {
      frames += 1;
      ctx.clearRect(0, 0, width, height);

      let active = 0;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.vx *= 0.99;
        p.rotation += p.vr;
        if (frames > 55) {
          p.alpha = Math.max(0, p.alpha - 0.02);
        }
        if (p.alpha <= 0 || p.y > height + 24) continue;
        active += 1;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (active > 0 && frames < 150) {
        raf = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, width, height);
    };
  }, [triggerKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
