"use client";

import { useEffect, useRef, type ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  intensity?: number;
};

export default function TiltCard({ children, className = "", intensity = 7 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(() => {
    return () => {
      if (frame.current) {
        window.cancelAnimationFrame(frame.current);
      }
    };
  }, []);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") {
      return;
    }

    const node = ref.current;
    if (!node) {
      return;
    }

    const canTilt = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)"
    ).matches;

    if (!canTilt) {
      return;
    }

    if (frame.current) {
      window.cancelAnimationFrame(frame.current);
    }

    const rect = node.getBoundingClientRect();

    frame.current = window.requestAnimationFrame(() => {
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.transform = `perspective(1200px) rotateX(${(-py * intensity).toFixed(2)}deg) rotateY(${(px * intensity).toFixed(2)}deg) translateY(-4px)`;
    });
  };

  const handleLeave = () => {
    const node = ref.current;
    if (!node) {
      return;
    }
    node.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)";
  };

  return (
    <div ref={ref} className={`tilt-card ${className}`} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      {children}
    </div>
  );
}
