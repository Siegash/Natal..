import { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  enabled: boolean;
  burstKey: number;
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  isStar: boolean;
  rotation: number;
  rotationSpeed: number;
  wobblePhase: number;
}

interface BurstSparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  rotation: number;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerRadius: number,
  rotation: number
) {
  const innerRadius = outerRadius * 0.26;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function SnowCanvas({ enabled, burstKey }: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef<BurstSparkle[]>([]);

  useEffect(() => {
    if (burstKey === 0) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.46;
    const palette = ['#f5d896', '#fbf5ea', '#e4b660', '#ff8b98', '#c8f0df'];

    for (let i = 0; i < 38; i++) {
      const angle = (Math.PI * 2 * i) / 38 + (Math.random() - 0.5) * 0.25;
      const speed = 2.4 + Math.random() * 5.8;
      burstRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 5 + Math.random() * 9,
        life: 0,
        maxLife: 48 + Math.random() * 34,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI,
      });
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const flakeCount = width < 640 ? 44 : 78;
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: idx % 7 === 0 ? 4.2 + Math.random() * 2.8 : 1.1 + Math.random() * 2.4,
      speedY: 0.45 + Math.random() * 1.15,
      speedX: (Math.random() - 0.5) * 0.35,
      opacity: 0.25 + Math.random() * 0.55,
      isStar: idx % 9 === 0,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.015,
      wobblePhase: Math.random() * Math.PI * 2,
    }));

    let frameId = 0;
    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.012;

      if (enabled && !prefersReduced) {
        for (const flake of flakes) {
          flake.y += flake.speedY;
          flake.x += flake.speedX + Math.sin(time + flake.wobblePhase) * 0.28;
          flake.rotation += flake.rotationSpeed;

          if (flake.y > height + 16) {
            flake.y = -12;
            flake.x = Math.random() * width;
          }
          if (flake.x > width + 16) flake.x = -12;
          if (flake.x < -16) flake.x = width + 12;

          ctx.fillStyle = flake.isStar
            ? `rgba(245, 216, 150, ${flake.opacity * 0.85})`
            : `rgba(251, 245, 234, ${flake.opacity})`;

          if (flake.isStar) {
            drawFourPointStar(ctx, flake.x, flake.y, flake.radius, flake.rotation);
          } else {
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (burstRef.current.length > 0) {
        burstRef.current = burstRef.current.filter((spark) => {
          spark.life += 1;
          if (spark.life >= spark.maxLife) return false;

          spark.x += spark.vx;
          spark.y += spark.vy;
          spark.vy += 0.08;
          spark.vx *= 0.985;
          spark.rotation += 0.04;

          const alpha = 1 - spark.life / spark.maxLife;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = spark.color;
          drawFourPointStar(ctx, spark.x, spark.y, spark.size, spark.rotation);
          ctx.restore();
          return true;
        });
      }

      frameId = window.requestAnimationFrame(render);
    };

    if (enabled || burstRef.current.length > 0) {
      frameId = window.requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, width, height);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(frameId);
    };
  }, [enabled, burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
