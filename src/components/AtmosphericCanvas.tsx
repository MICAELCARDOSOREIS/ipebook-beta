"use client";

import { useEffect, useRef } from "react";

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
  flipPhase: number;
  flipSpeed: number;
  kind: "flower" | "petal";
  depth: number;
};

/**
 * Desenha uma pétala orgânica de ipê-amarelo com curva Bézier e gradiente solar.
 */
function drawPetal(
  ctx: CanvasRenderingContext2D,
  size: number,
) {
  const grad = ctx.createLinearGradient(0, -size, 0, size);
  grad.addColorStop(0, "#D97706");
  grad.addColorStop(0.45, "#F5B718");
  grad.addColorStop(1, "#FDE68A");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.85);
  ctx.bezierCurveTo(
    size * 0.72,
    -size * 0.55,
    size * 0.85,
    size * 0.45,
    0,
    size * 0.95,
  );
  ctx.bezierCurveTo(
    -size * 0.85,
    size * 0.45,
    -size * 0.72,
    -size * 0.55,
    0,
    -size * 0.85,
  );
  ctx.closePath();
  ctx.fill();

  // Nervura central sutil
  ctx.strokeStyle = "rgba(180, 83, 9, 0.25)";
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.65);
  ctx.lineTo(0, size * 0.55);
  ctx.stroke();
}

/**
 * Desenha uma flor completa de ipê-amarelo (5 pétalas campanuladas + miolo quente).
 */
function drawIpeFlower(
  ctx: CanvasRenderingContext2D,
  size: number,
) {
  const petalLen = size * 0.88;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    const grad = ctx.createRadialGradient(0, 0, 1, 0, -petalLen * 0.5, petalLen);
    grad.addColorStop(0, "#B45309");
    grad.addColorStop(0.35, "#F5B718");
    grad.addColorStop(1, "#FDE68A");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      -size * 0.42,
      -petalLen * 0.35,
      -size * 0.48,
      -petalLen * 0.95,
      0,
      -petalLen,
    );
    ctx.bezierCurveTo(
      size * 0.48,
      -petalLen * 0.95,
      size * 0.42,
      -petalLen * 0.35,
      0,
      0,
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Miolo quente da flor
  ctx.fillStyle = "#92400E";
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.14, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Flores e pétalas de ipê-amarelo caindo com física de brisa, giro 3D,
 * profundidade e repulsão suave pelo cursor.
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
      pointer.vx = (e.clientX - pointer.x) * 0.08;
      pointer.vy = (e.clientY - pointer.y) * 0.08;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const count = Math.min(34, Math.max(16, Math.floor(width / 46)));
    const items: IpeItem[] = Array.from({ length: count }, (_, i) => {
      const depth = 0.55 + Math.random() * 0.75; // parallax de tamanho e velocidade
      const isFlower = i % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (0.42 + Math.random() * 0.55) * depth,
        size: (isFlower ? 10 : 7.5) * depth,
        alpha: Math.min(0.92, 0.52 + depth * 0.35),
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.022,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.014 + Math.random() * 0.018,
        swayAmp: 0.35 + Math.random() * 0.65,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.022 + Math.random() * 0.024,
        kind: isFlower ? "flower" : "petal",
        depth,
      };
    });

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const item of items) {
        if (!reduceMotion) {
          item.swayPhase += item.swaySpeed;
          item.flipPhase += item.flipSpeed;
          item.rot += item.vRot;

          // Brisa orgânica + queda natural
          item.x += item.vx + Math.sin(item.swayPhase) * item.swayAmp;
          item.y += item.vy;

          // Interação suave com o cursor (vento ao passar o mouse)
          const dx = item.x - pointer.x;
          const dy = item.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            const force = ((140 - dist) / 140) * 1.4;
            item.x += (dx / dist) * force + pointer.vx * 0.15;
            item.y += (dy / dist) * force * 0.6;
            item.rot += 0.03 * force;
          }

          if (item.y > height + 30) {
            item.y = -30;
            item.x = Math.random() * width;
          }
          if (item.x > width + 30) item.x = -30;
          if (item.x < -30) item.x = width + 30;
        }

        // Simula giro 3D da pétala no ar
        const tiltScale = 0.52 + 0.48 * Math.abs(Math.cos(item.flipPhase));

        ctx.save();
        ctx.globalAlpha = item.alpha;
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.scale(1, tiltScale);

        // Sombra suave sobre o creme do fundo
        ctx.shadowColor = "rgba(88, 51, 31, 0.18)";
        ctx.shadowBlur = 8 * item.depth;
        ctx.shadowOffsetY = 5 * item.depth;

        if (item.kind === "flower") {
          drawIpeFlower(ctx, item.size);
        } else {
          drawPetal(ctx, item.size);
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
