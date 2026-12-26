import { useEffect, useRef } from 'react';

export function HeroCubeGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerX = width * 0.6;
    let pointerY = height * 0.45;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const drawIsoTile = (cx: number, cy: number, size: number, elev: number, glow: number) => {
      const w = size * 0.92;
      const h = size * 0.48;
      const y = cy - elev;

      // Top diamond face
      ctx.beginPath();
      ctx.moveTo(cx, y - h);
      ctx.lineTo(cx + w, y);
      ctx.lineTo(cx, y + h);
      ctx.lineTo(cx - w, y);
      ctx.closePath();

      const alphaFill = 0.03 + glow * 0.14;
      ctx.fillStyle =
        glow > 0.35
          ? `rgba(0, 240, 255, ${alphaFill})`
          : `rgba(15, 28, 60, ${0.42 + glow * 0.3})`;
      ctx.fill();

      ctx.strokeStyle =
        glow > 0.25
          ? `rgba(0, 240, 255, ${0.12 + glow * 0.42})`
          : 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = glow > 0.35 ? 1.15 : 0.7;
      ctx.stroke();

      // Subtle right wall depth when elevated
      if (elev > 2) {
        ctx.beginPath();
        ctx.moveTo(cx + w, y);
        ctx.lineTo(cx, y + h);
        ctx.lineTo(cx, y + h + elev * 0.75);
        ctx.lineTo(cx + w, y + elev * 0.75);
        ctx.closePath();
        ctx.fillStyle = `rgba(6, 14, 34, ${0.65})`;
        ctx.fill();
      }
    };

    const render = (time: number) => {
      const t = prefersReduced ? 0 : time * 0.0012;
      ctx.clearRect(0, 0, width, height);

      const tileSize = width < 768 ? 38 : 48;
      const stepX = tileSize * 1.9;
      const stepY = tileSize * 1.02;
      const cols = Math.ceil(width / stepX) + 3;
      const rows = Math.ceil(height / stepY) + 3;

      for (let r = -1; r < rows; r += 1) {
        for (let c = -1; c < cols; c += 1) {
          const offsetX = r % 2 === 0 ? 0 : stepX * 0.5;
          const cx = c * stepX + offsetX;
          const cy = r * stepY;

          const dx = cx - pointerX;
          const dy = cy - pointerY;
          const dist = Math.hypot(dx, dy);
          const mouseGlow = Math.max(0, 1 - dist / 240);
          const wave = Math.sin(t + c * 0.65 + r * 0.55) * 0.5 + 0.5;
          const elev = wave * 7 + mouseGlow * 14;
          const glow = Math.min(1, mouseGlow * 0.85 + Math.pow(wave, 3) * 0.25);

          drawIsoTile(cx, cy, tileSize * 0.94, elev, glow);

          // Tiny tech '+' mark on select grid intersections
          if ((r + c) % 3 === 0) {
            ctx.fillStyle = `rgba(217, 164, 102, ${0.08 + glow * 0.35})`;
            ctx.fillRect(cx - 1, cy - elev - 1, 2, 2);
          }
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
