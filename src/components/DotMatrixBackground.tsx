import { useEffect, useRef } from 'react';

interface DotState {
  x: number;
  y: number;
  glow: number;
}

export function DotMatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const SPACING = 26;
    const RADIUS = 175;
    const BASE_DOT_SIZE = 1.1;
    const MAX_DOT_SIZE = 2.3;

    const mouse = { x: -9999, y: -9999, active: false };
    let dots: DotState[] = [];

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const nextDots: DotState[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          nextDots.push({
            x: c * SPACING,
            y: r * SPACING,
            glow: 0,
          });
        }
      }
      dots = nextDots;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let targetGlow = 0;

        if (mouse.active) {
          const dx = dot.x - mouse.x;
          const dy = dot.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < RADIUS * RADIUS) {
            const dist = Math.sqrt(distSq);
            // Smooth quadratic falloff from cursor center
            const t = 1 - dist / RADIUS;
            targetGlow = t * t;
          }
        }

        // Fast rise, smooth lingering trail decay
        if (targetGlow > dot.glow) {
          dot.glow += (targetGlow - dot.glow) * 0.35;
        } else {
          dot.glow += (targetGlow - dot.glow) * 0.08;
        }

        const g = dot.glow;
        const size = BASE_DOT_SIZE + (MAX_DOT_SIZE - BASE_DOT_SIZE) * g;

        if (g > 0.02) {
          // Soft outer halo for illuminated dots
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, size * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 158, 11, ${g * 0.16})`;
          ctx.fill();

          // Bright core dot
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);
          const alpha = 0.14 + g * 0.82;
          ctx.fillStyle = `rgba(253, 230, 138, ${alpha})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, BASE_DOT_SIZE, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    buildGrid();
    window.addEventListener('resize', buildGrid);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
