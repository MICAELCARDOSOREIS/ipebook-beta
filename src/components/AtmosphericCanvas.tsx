"use client";

import { useEffect, useRef } from "react";

type PetalVariant = "curled" | "lobed" | "flower";

type IpeItem = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rot: number;
  vRot: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  tumblePhase: number;
  tumbleSpeed: number;
  skewPhase: number;
  variant: PetalVariant;
  depth: number;
};

/**
 * Pétala solta de ipê-amarelo assimétrica e levemente enrolada nas bordas.
 */
function drawCurledPetal(ctx: CanvasRenderingContext2D, size: number) {
  const grad = ctx.createLinearGradient(-size * 0.4, -size, size * 0.5, size);
  grad.addColorStop(0, "#B45309");
  grad.addColorStop(0.28, "#F59E0B");
  grad.addColorStop(0.72, "#F5B718");
  grad.addColorStop(1, "#FEF08A");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(-size * 0.1, -size * 0.95);
  ctx.bezierCurveTo(
    size * 0.65,
    -size * 0.72,
    size * 0.95,
    size * 0.15,
    size * 0.22,
    size * 0.92,
  );
  ctx.quadraticCurveTo(0, size * 1.05, -size * 0.28, size * 0.85);
  ctx.bezierCurveTo(
    -size * 0.82,
    size * 0.3,
    -size * 0.52,
    -size * 0.6,
    -size * 0.1,
    -size * 0.95,
  );
  ctx.closePath();
  ctx.fill();

  // Reflexo de luz na dobra da pétala
  ctx.fillStyle = "rgba(255, 251, 235, 0.35)";
  ctx.beginPath();
  ctx.ellipse(size * 0.12, size * 0.1, size * 0.22, size * 0.48, 0.28, 0, Math.PI * 2);
  ctx.fill();

  // Nervura curva suave
  ctx.strokeStyle = "rgba(146, 64, 14, 0.22)";
  ctx.lineWidth = 0.65;
  ctx.beginPath();
  ctx.moveTo(-size * 0.06, -size * 0.78);
  ctx.quadraticCurveTo(size * 0.12, 0, size * 0.04, size * 0.7);
  ctx.stroke();
}

/**
 * Par de pétalas unidas (fragmento da corola tubular do ipê).
 */
function drawLobedPetals(ctx: CanvasRenderingContext2D, size: number) {
  for (const angle of [-0.36, 0.36]) {
    ctx.save();
    ctx.rotate(angle);
    drawCurledPetal(ctx, size * 0.82);
    ctx.restore();
  }
}

/**
 * Flor completa de ipê-amarelo (5 pétalas onduladas + garganta âmbar).
 */
function drawIpeFlower(ctx: CanvasRenderingContext2D, size: number) {
  const petalLen = size * 0.95;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5 + (i % 2 === 0 ? 0.05 : -0.04));

    const grad = ctx.createRadialGradient(0, 0, 1, 0, -petalLen * 0.55, petalLen);
    grad.addColorStop(0, "#92400E");
    grad.addColorStop(0.28, "#D97706");
    grad.addColorStop(0.68, "#F5B718");
    grad.addColorStop(1, "#FEF08A");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      -size * 0.36,
      -petalLen * 0.32,
      -size * 0.56,
      -petalLen * 0.85,
      -size * 0.12,
      -petalLen,
    );
    ctx.quadraticCurveTo(0, -petalLen * 0.92, size * 0.14, -petalLen);
    ctx.bezierCurveTo(
      size * 0.56,
      -petalLen * 0.85,
      size * 0.36,
      -petalLen * 0.32,
      0,
      0,
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Garganta quente e estames dourados
  ctx.fillStyle = "#78350F";
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FEF08A";
  for (let s = 0; s < 4; s++) {
    const a = (s * Math.PI) / 2 + 0.4;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * size * 0.14, Math.sin(a) * size * 0.14, size * 0.04, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Pétalas e flores de ipê-amarelo com silhuetas botânicas orgânicas,
 * giro 3D aerodinâmico, brisa contínua e interação suave com o cursor.
 */
export function AtmosphericCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setSize();

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.vx = Math.max(-12, Math.min(12, (e.clientX - pointer.x) * 0.08));
      pointer.vy = Math.max(-12, Math.min(12, (e.clientY - pointer.y) * 0.08));
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const isMobile = width < 768;
    const count = isMobile ? 13 : Math.min(26, Math.max(16, Math.floor(width / 58)));

    const items: IpeItem[] = Array.from({ length: count }, (_, i) => {
      const depth = 0.55 + Math.random() * 0.75;
      const variant: PetalVariant =
        i % 5 === 0 ? "flower" : i % 3 === 0 ? "lobed" : "curled";
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.35) * 0.28,
        vy: (0.36 + Math.random() * 0.48) * depth,
        size: (variant === "flower" ? 10.5 : variant === "lobed" ? 8.5 : 8) * depth,
        alpha: Math.min(0.92, 0.55 + depth * 0.32),
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.018,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.015,
        swayAmp: 0.35 + Math.random() * 0.55,
        tumblePhase: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.018 + Math.random() * 0.02,
        skewPhase: Math.random() * Math.PI * 2,
        variant,
        depth,
      };
    });

    let raf = 0;
    let time = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.008;
      const globalGust = Math.sin(time) * 0.18;

      for (const item of items) {
        if (!reduceMotion) {
          item.swayPhase += item.swaySpeed;
          item.tumblePhase += item.tumbleSpeed;
          item.skewPhase += item.tumbleSpeed * 0.7;
          item.rot += item.vRot;

          item.x += item.vx + globalGust + Math.sin(item.swayPhase) * item.swayAmp;
          item.y += item.vy;

          const dx = item.x - pointer.x;
          const dy = item.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            const force = ((140 - dist) / 140) * 1.45;
            item.x += (dx / dist) * force + pointer.vx * 0.14;
            item.y += (dy / dist) * force * 0.55;
            item.rot += 0.028 * force;
          }

          if (item.y > height + 32) {
            item.y = -32;
            item.x = Math.random() * width;
          }
          if (item.x > width + 32) item.x = -32;
          if (item.x < -32) item.x = width + 32;
        }

        const scaleX = 0.78 + 0.22 * Math.sin(item.skewPhase);
        const scaleY = 0.48 + 0.52 * Math.abs(Math.cos(item.tumblePhase));

        ctx.save();
        ctx.globalAlpha = item.alpha;
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.scale(scaleX, scaleY);

        ctx.shadowColor = "rgba(88, 51, 31, 0.16)";
        ctx.shadowBlur = 7 * item.depth;
        ctx.shadowOffsetY = 4 * item.depth;

        if (item.variant === "flower") {
          drawIpeFlower(ctx, item.size);
        } else if (item.variant === "lobed") {
          drawLobedPetals(ctx, item.size);
        } else {
          drawCurledPetal(ctx, item.size);
        }

        ctx.restore();
      }

      if (!reduceMotion) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener("resize", setSize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", setSize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  );
}
