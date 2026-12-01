"use client";

import { useEffect, useRef } from "react";

type Point = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  accent: boolean;
};

export default function AmbientScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const isSmall = window.innerWidth < 768;
    const count = isSmall ? 26 : 52;
    const points: Point[] = [];
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let width = 0;
    let height = 0;
    let raf = 0;
    let resizeFrame = 0;
    let running = true;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      points.length = 0;
      for (let i = 0; i < count; i += 1) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: Math.random() * 0.8 + 0.2,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          size: Math.random() * 1.6 + 0.5,
          accent: Math.random() > 0.7
        });
      }
    };

    const draw = () => {
      if (!running) {
        return;
      }

      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      ctx.clearRect(0, 0, width, height);

      const offsetX = (mouse.x - 0.5) * 42;
      const offsetY = (mouse.y - 0.5) * 42;

      for (let i = 0; i < points.length; i += 1) {
        const p = points[i];
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;

        if (p.x < -60) p.x = width + 60;
        if (p.x > width + 60) p.x = -60;
        if (p.y < -60) p.y = height + 60;
        if (p.y > height + 60) p.y = -60;

        const px = p.x + offsetX * p.z;
        const py = p.y + offsetY * p.z;

        for (let j = i + 1; j < points.length; j += 1) {
          const q = points[j];
          const dx = px - (q.x + offsetX * q.z);
          const dy = py - (q.y + offsetY * q.z);
          const dist = Math.hypot(dx, dy);

          if (dist < 150) {
            ctx.strokeStyle = `rgba(255, 117, 72, ${0.10 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(q.x + offsetX * q.z, q.y + offsetY * q.z);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.fillStyle = p.accent
          ? `rgba(255, 117, 72, ${0.55 * p.z})`
          : `rgba(245, 243, 239, ${0.22 * p.z})`;
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = window.requestAnimationFrame(draw);
    };

    const onMouse = (event: MouseEvent) => {
      if (!finePointer) {
        return;
      }
      mouse.tx = event.clientX / window.innerWidth;
      mouse.ty = event.clientY / window.innerHeight;
    };

    const onVisibility = () => {
      if (reduceMotion) {
        return;
      }
      running = !document.hidden;
      if (running) {
        raf = window.requestAnimationFrame(draw);
      } else {
        window.cancelAnimationFrame(raf);
      }
    };

    const onResize = () => {
      if (resizeFrame) {
        window.cancelAnimationFrame(resizeFrame);
      }

      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        const widthChanged = width !== window.innerWidth;
        resize();

        if (widthChanged) {
          seed();
        }

        if (reduceMotion) {
          draw();
          window.cancelAnimationFrame(raf);
        }
      });
    };

    resize();
    seed();

    if (reduceMotion) {
      draw();
      window.cancelAnimationFrame(raf);
    } else {
      raf = window.requestAnimationFrame(draw);
    }

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouse, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-[0.55]" />
      <div className="absolute -left-40 top-[12%] h-[30rem] w-[30rem] rounded-full bg-accent/[0.06] blur-[140px]" />
      <div className="absolute -right-40 top-[55%] h-[26rem] w-[26rem] rounded-full bg-accent-soft/[0.04] blur-[150px]" />
    </div>
  );
}
