'use client';

import { useEffect, useRef } from 'react';
import { mulberry32 } from '@/lib/rng';
import { prefersReducedMotion } from '@/lib/motion';

interface SpherePoint {
  phi: number;
  theta: number;
  r: number;
  crimson: boolean;
}

interface StarPoint {
  rx: number;
  ry: number;
  r: number;
  fourPoint: boolean;
}

function buildPoints(count: number): { pts: SpherePoint[]; stars: StarPoint[] } {
  const rand = mulberry32(20261217);
  const golden = Math.PI * (1 + Math.sqrt(5));
  const pts: SpherePoint[] = [];

  for (let i = 0; i < count; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = golden * i + (rand() - 0.5) * 0.1;
    pts.push({
      phi,
      theta,
      r: rand() < 0.22 ? 1.35 : 0.85,
      crimson: rand() < 0.72,
    });
  }

  const stars: StarPoint[] = [];
  for (let i = 0; i < 42; i++) {
    stars.push({
      rx: rand(),
      ry: rand(),
      r: 0.65 + rand() * 1.1,
      fourPoint: i % 8 === 0,
    });
  }

  return { pts, stars };
}

export function ParticleSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const { pts, stars } = buildPoints(isMobile ? 820 : 2500);

    let w = 0;
    let h = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(() => resize()) : null;
    ro?.observe(canvas);

    let angle = 0;
    let rafId = 0;
    let lastTime = performance.now();
    let isVisible = true;
    let isTabVisible = document.visibilityState === 'visible';
    let reducedMotion = prefersReducedMotion();

    const drawFrame = () => {
      if (w === 0 || h === 0) return;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.56;
      const cy = h * 0.52;
      const radius = Math.min(w, h) * 0.38;

      // Faint orbital arcs
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.strokeStyle = '#D6282F';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx + 24, cy + 6, radius * 1.48, radius * 0.98, -0.32, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = 0.16;
      ctx.strokeStyle = '#2C2C2C';
      ctx.beginPath();
      ctx.ellipse(cx + 42, cy + 12, radius * 1.72, radius * 1.18, 0.48, 0, Math.PI * 2);
      ctx.stroke();

      // Sparse subtle stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!s) continue;
        const sx = s.rx * w;
        const sy = s.ry * h;
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : '#D6282F';
        if (s.fourPoint) {
          const d = s.r * 3.4;
          ctx.beginPath();
          ctx.moveTo(sx, sy - d);
          ctx.lineTo(sx + d * 0.22, sy - d * 0.22);
          ctx.lineTo(sx + d, sy);
          ctx.lineTo(sx + d * 0.22, sy + d * 0.22);
          ctx.lineTo(sx, sy + d);
          ctx.lineTo(sx - d * 0.22, sy + d * 0.22);
          ctx.lineTo(sx - d, sy);
          ctx.lineTo(sx - d * 0.22, sy - d * 0.22);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Sculpted organic sphere dots with back-hemisphere depth fade & subtle pointer tilt
      const tiltX = smoothY * 0.22;
      const cosTilt = Math.cos(tiltX);
      const sinTilt = Math.sin(tiltX);

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!p) continue;
        const rotTheta = p.theta + angle + smoothX * 0.35;
        const wave =
          1 +
          0.13 * Math.sin(3 * p.phi + rotTheta * 2) +
          0.075 * Math.cos(4 * p.phi - rotTheta * 1.5);
        const rScaled = radius * wave;
        const x = Math.sin(p.phi) * Math.cos(rotTheta);
        const yRaw = Math.cos(p.phi);
        const zRaw = Math.sin(p.phi) * Math.sin(rotTheta);
        const y = yRaw * cosTilt - zRaw * sinTilt;
        const z = yRaw * sinTilt + zRaw * cosTilt;
        const depth = (z + 1) * 0.5;
        const depthCurve = depth * depth;
        const sx = cx + x * rScaled;
        const sy = cy + y * rScaled;

        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(sx, sy, p.r * (0.65 + depth * 0.8), 0, Math.PI * 2);
        ctx.fillStyle = p.crimson
          ? `rgba(232, 72, 78, ${0.16 + depthCurve * 0.84})`
          : `rgba(255, 255, 255, ${0.1 + depthCurve * 0.48})`;
        ctx.fill();
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      // Smooth 0.14 rad/s rotation + damped pointer parallax
      angle += 0.14 * dt;
      smoothX += (pointerX - smoothX) * Math.min(1, dt * 4);
      smoothY += (pointerY - smoothY) * Math.min(1, dt * 4);
      drawFrame();
      if (!reducedMotion && isVisible && isTabVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startOrStop = () => {
      cancelAnimationFrame(rafId);
      drawFrame();
      if (!reducedMotion && isVisible && isTabVisible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isVisible = entry.isIntersecting;
              startOrStop();
            },
            { threshold: 0.01 },
          )
        : null;

    io?.observe(canvas);

    const onVisibility = () => {
      isTabVisible = document.visibilityState === 'visible';
      startOrStop();
    };

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      reducedMotion = mq.matches;
      startOrStop();
    };

    const onResize = () => {
      resize();
      drawFrame();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || window.innerWidth === 0 || window.innerHeight === 0) return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    document.addEventListener('visibilitychange', onVisibility);
    mq.addEventListener('change', onMotionChange);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    startOrStop();

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      mq.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-0 w-full md:w-[60%] h-[62%] md:h-full opacity-45 md:opacity-95"
    />
  );
}
