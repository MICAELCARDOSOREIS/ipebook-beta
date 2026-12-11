"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
};

/** Entrada da Hero com conteúdo visível mesmo antes da hidratação. */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  yOffset = 28,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const animation = el.animate(
      [
        { opacity: 0, transform: `translate3d(0, ${yOffset}px, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      {
        duration: 650,
        delay: delayMs,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        fill: "backwards",
      },
    );
    return () => animation.cancel();
  }, [delayMs, yOffset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

/**
 * Efeito magnético sutil para botões e CTAs em desktop.
 */
export function Magnetic({
  children,
  className = "",
  strength = 0.24,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      setOffset({ x: relX * strength, y: relY * strength });
    };

    const onLeave = () => setOffset({ x: 0, y: 0 });

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      className={`inline-block ${className}`}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 480ms cubic-bezier(0.23, 1, 0.32, 1)"
            : "transform 80ms linear",
      }}
    >
      {children}
    </div>
  );
}

type ParallaxTiltProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Inclinação 3D interativa estilo estúdio para o card de destaque dos livros.
 */
export function ParallaxTilt({ children, className = "" }: ParallaxTiltProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rx: -py * 8,
        ry: px * 10,
        scale: 1.015,
      });
    };

    const onLeave = () => setTilt({ rx: 0, ry: 0, scale: 1 });

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div style={{ perspective: "1100px" }} className={className}>
      <div
        ref={ref}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale})`,
          transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Barra fina de progresso de leitura/scroll no topo da janela.
 */
export function ScrollProgressBar() {
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setRatio(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 h-[2px] w-full bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#2B6334] via-[#F5B718] to-[#D97706] transition-[width] duration-75"
        style={{ width: `${ratio * 100}%` }}
      />
    </div>
  );
}
