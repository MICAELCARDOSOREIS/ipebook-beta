"use client";

import { useEffect, useState } from "react";

/**
 * Cortina de entrada editorial (00 -> 100) em papel pólen IpêBook.
 */
export function StudioPreloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadyPlayed: string | null = null;
    try {
      alreadyPlayed = window.sessionStorage.getItem("ipebook-beta-intro-v2");
    } catch {
      // Navegação privada pode bloquear o armazenamento.
    }
    if (reduceMotion || alreadyPlayed) {
      setHidden(true);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        try {
          window.sessionStorage.setItem("ipebook-beta-intro-v2", "1");
        } catch {
          // A animação termina normalmente sem armazenamento.
        }
        setTimeout(() => setDone(true), 120);
        setTimeout(() => setHidden(true), 820);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#1E4E27] px-6 py-8 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:px-12 md:py-10 ${
        done ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-editorial text-xl font-bold text-[#FCFAF5]">
          IpêBook
        </span>
        <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#F5B718]">
          Piripiri · PI
        </span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="font-mono-tech mb-2 text-xs uppercase tracking-[0.22em] text-[#D2EBD4]">
            Carregando edição beta
          </p>
          <div className="h-[3px] w-48 overflow-hidden rounded-full bg-[#FCFAF5]/20 sm:w-72">
            <div
              className="h-full bg-[#F5B718] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <span className="font-editorial text-5xl font-bold tabular-nums text-[#FCFAF5] sm:text-7xl">
          {String(progress).padStart(2, "0")}
          <span className="text-[#F5B718]">%</span>
        </span>
      </div>
    </div>
  );
}
