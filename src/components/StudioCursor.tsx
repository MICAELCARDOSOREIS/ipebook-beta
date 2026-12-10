"use client";

import { useEffect, useState } from "react";

/**
 * Cursor editorial discreto para desktop (pointer: fine),
 * ajustado para alto contraste sobre o papel pólen #FCFAF5.
 */
export function StudioCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [interactive, setInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const isAction = Boolean(target?.closest("a, button, [role='button']"));
      setInteractive(isAction);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-150 ${
          interactive
            ? "h-10 w-10 border-[#1E4E27] bg-[#F5B718]/20"
            : "h-5 w-5 border-[#58331F]/45 bg-transparent"
        }`}
      />
    </div>
  );
}
