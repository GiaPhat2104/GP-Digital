import { useEffect, useRef } from 'react';

interface CityNode {
  label: string;
  lat: number;
  lon: number;
  primary?: boolean;
}

const CITIES: CityNode[] = [
  { label: 'TP. Hồ Chí Minh', lat: 10.8, lon: 106.7, primary: true },
  { label: 'Singapore', lat: 1.35, lon: 103.8 },
  { label: 'Tokyo', lat: 35.7, lon: 139.7 },
  { label: 'San Francisco', lat: 37.8, lon: -122.4 },
  { label: 'London', lat: 51.5, lon: -0.12 },
  { label: 'Berlin', lat: 52.5, lon: 13.4 },
  { label: 'Sydney', lat: -33.9, lon: 151.2 },
];

function latLonToVec(latDeg: number, lonDeg: number) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: -Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  };
}

export function DottedGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || 720;
    let height = canvas.clientHeight || 520;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rotY = -1.65; // Facing Asia / Vietnam initially
    let rotX = 0.25;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;

    // Generate Fibonacci sphere dots
    const dotCount = 520;
    const spherePoints: Array<{ x: number; y: number; z: number; gold: boolean }> = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dotCount; i += 1) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      spherePoints.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        gold: i % 17 === 0,
      });
    }

    const cityVecs = CITIES.map((c) => ({ ...c, v: latLonToVec(c.lat, c.lon) }));

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : 720;
      height = parent ? parent.clientHeight : 520;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const project = (p: { x: number; y: number; z: number }, radius: number, cx: number, cy: number) => {
      // Rotate Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      // Rotate X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      return {
        x: cx + x1 * radius,
        y: cy + y2 * radius,
        z: z2,
      };
    };

    const draw = () => {
      if (!dragging) {
        rotY += 0.0022;
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.52;
      const radius = Math.min(width, height) * 0.42;

      // Subtle atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius * 1.18);
      halo.addColorStop(0, 'rgba(0, 240, 255, 0.14)');
      halo.addColorStop(0.55, 'rgba(14, 165, 233, 0.08)');
      halo.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Dotted globe surface
      for (let i = 0; i < spherePoints.length; i += 1) {
        const pr = project(spherePoints[i], radius, cx, cy);
        if (pr.z < -0.15) continue;
        const depth = Math.max(0, (pr.z + 0.15) / 1.15);
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, 1.1 + depth * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = spherePoints[i].gold
          ? `rgba(217, 164, 102, ${0.14 + depth * 0.42})`
          : `rgba(56, 189, 248, ${0.09 + depth * 0.45})`;
        ctx.fill();
      }

      // Dashed arcs from Ho Chi Minh City to other nodes
      const origin = cityVecs[0];
      const oProj = project(origin.v, radius, cx, cy);

      for (let i = 1; i < cityVecs.length; i += 1) {
        const target = cityVecs[i];
        const tProj = project(target.v, radius, cx, cy);
        if (oProj.z < 0 && tProj.z < 0) continue;

        const midX = (oProj.x + tProj.x) / 2;
        const midY = (oProj.y + tProj.y) / 2 - Math.hypot(tProj.x - oProj.x, tProj.y - oProj.y) * 0.28;

        ctx.save();
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(oProj.x, oProj.y);
        ctx.quadraticCurveTo(midX, midY, tProj.x, tProj.y);
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // City pins & collision-aware labels
      const placedLabels: Array<{ x: number; y: number }> = [];
      for (const city of cityVecs) {
        const pr = project(city.v, radius, cx, cy);
        if (pr.z < 0.05) continue;
        const alpha = Math.min(1, pr.z * 1.25);

        ctx.beginPath();
        ctx.arc(pr.x, pr.y, city.primary ? 4.2 : 2.6, 0, Math.PI * 2);
        ctx.fillStyle = city.primary
          ? `rgba(217, 164, 102, ${alpha})`
          : `rgba(0, 240, 255, ${alpha})`;
        ctx.fill();

        if (city.primary) {
          ctx.beginPath();
          ctx.arc(pr.x, pr.y, 9, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(217, 164, 102, ${alpha * 0.45})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        const labelX = pr.x + 8;
        let labelY = pr.y + 3;
        const collides = placedLabels.some(
          (p) => Math.abs(p.x - labelX) < 58 && Math.abs(p.y - labelY) < 14,
        );
        if (collides && !city.primary) {
          labelY += 16;
        }
        const stillCollides =
          !city.primary &&
          placedLabels.some((p) => Math.abs(p.x - labelX) < 54 && Math.abs(p.y - labelY) < 12);
        if (stillCollides) continue;

        placedLabels.push({ x: labelX, y: labelY });
        ctx.font = city.primary ? '600 11px JetBrains Mono, monospace' : '500 10px JetBrains Mono, monospace';
        ctx.fillStyle = city.primary
          ? `rgba(248, 230, 198, ${alpha})`
          : `rgba(226, 232, 240, ${alpha * 0.85})`;
        ctx.fillText(city.label, labelX, labelY);
      }

      rafId = requestAnimationFrame(draw);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.008;
      rotX = Math.max(-0.8, Math.min(0.8, rotX + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', resize);

    rafId = requestAnimationFrame(draw);

    return () => {
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive global connectivity globe"
      className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
    />
  );
}
