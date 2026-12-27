"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  z: number;
  radius: number;
  speed: number;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export default function HeroMotionBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover)").matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      const count = width < 720 ? 18 : width < 1040 ? 28 : 42;
      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: 0.4 + Math.random() * 1.4,
          radius: 0.8 + Math.random() * 1.8,
          speed: 0.15 + Math.random() * 0.45,
        });
      }
    };

    const drawBackgroundGlow = (time: number) => {
      const driftX = Math.sin(time * 0.00024) * width * 0.04;
      const driftY = Math.cos(time * 0.00018) * height * 0.03;

      const gradientA = context.createRadialGradient(
        width * 0.18 + driftX + pointerX * 28,
        height * 0.24 + driftY + pointerY * 18,
        0,
        width * 0.18 + driftX + pointerX * 28,
        height * 0.24 + driftY + pointerY * 18,
        width * 0.62,
      );
      gradientA.addColorStop(0, "rgba(94, 234, 212, 0.22)");
      gradientA.addColorStop(1, "rgba(94, 234, 212, 0)");

      const gradientB = context.createRadialGradient(
        width * 0.82 - driftX + pointerX * 20,
        height * 0.84 - driftY + pointerY * 14,
        0,
        width * 0.82 - driftX + pointerX * 20,
        height * 0.84 - driftY + pointerY * 14,
        width * 0.56,
      );
      gradientB.addColorStop(0, "rgba(34, 211, 238, 0.2)");
      gradientB.addColorStop(1, "rgba(34, 211, 238, 0)");

      context.fillStyle = gradientA;
      context.fillRect(0, 0, width, height);

      context.fillStyle = gradientB;
      context.fillRect(0, 0, width, height);
    };

    const drawWave = (time: number) => {
      const columns = width < 720 ? 14 : 20;
      const rows = width < 720 ? 5 : 6;
      const xStep = width / columns;
      const yStep = (height * 0.75) / rows;
      const amplitude = width < 720 ? 5 : 9;

      for (let row = 0; row <= rows; row += 1) {
        for (let column = 0; column <= columns; column += 1) {
          const baseX = column * xStep;
          const baseY = row * yStep + height * 0.08;
          const waveOffset = Math.sin(time * 0.0016 + column * 0.32 + row * 0.58) * amplitude;
          const depth = 1 - row / (rows + 1);
          const x = baseX + pointerX * depth * 14;
          const y = baseY + waveOffset + pointerY * depth * 10;
          const radius = 0.9 + depth * 1.4;
          const alpha = clamp(0.06 + depth * 0.16, 0.06, 0.24);

          context.fillStyle = `rgba(15, 118, 110, ${alpha})`;
          context.beginPath();
          context.arc(x, y, radius, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const drawParticles = (time: number) => {
      particles.forEach((particle) => {
        const driftX = Math.sin(time * 0.00055 * particle.speed + particle.y * 0.02) * 0.28;
        const driftY = Math.cos(time * 0.00045 * particle.speed + particle.x * 0.015) * 0.2;

        particle.x += driftX;
        particle.y += driftY - 0.08 * particle.speed;

        if (particle.y < -10) {
          particle.y = height + 10;
          particle.x = Math.random() * width;
        }
        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;

        const parallaxX = pointerX * particle.z * 8;
        const parallaxY = pointerY * particle.z * 5;
        const alpha = clamp(0.1 + particle.z * 0.08, 0.1, 0.28);

        context.fillStyle = `rgba(34, 211, 238, ${alpha})`;
        context.beginPath();
        context.arc(particle.x + parallaxX, particle.y + parallaxY, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
    };

    const render = (time: number) => {
      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      context.clearRect(0, 0, width, height);
      drawBackgroundGlow(time);
      drawWave(time);
      drawParticles(time);

      if (!reducedMotion) {
        raf = window.requestAnimationFrame(render);
      }
    };

    const pointerTarget = canvas.closest("section") ?? canvas.parentElement ?? window;

    const onPointerMove = (event: Event) => {
      if (!canHover) return;
      const pointerEvent = event as PointerEvent;
      const rect = canvas.getBoundingClientRect();
      const px = (pointerEvent.clientX - rect.left) / rect.width - 0.5;
      const py = (pointerEvent.clientY - rect.top) / rect.height - 0.5;
      targetX = clamp(px, -0.5, 0.5);
      targetY = clamp(py, -0.5, 0.5);
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    resize();
    if (reducedMotion) {
      render(0);
    } else {
      raf = window.requestAnimationFrame(render);
    }

    window.addEventListener("resize", resize);
    pointerTarget.addEventListener("pointermove", onPointerMove);
    pointerTarget.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      pointerTarget.removeEventListener("pointermove", onPointerMove);
      pointerTarget.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}
