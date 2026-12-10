"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { BETA_LINKS } from "@/lib/betaLinks";

/**
 * Barra inferior fixa no mobile (visível após rolar da Hero),
 * respeitando safe-area-inset-bottom do Android/iOS.
 */
export function MobileBetaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 border-t border-[#E4DCCF] bg-[#FCFAF5]/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <a
          href="#fluxo"
          className="text-xs font-semibold text-[#58331F] underline decoration-[#D3C8B6] underline-offset-4"
        >
          Ver 3 passos
        </a>
        <a
          href={BETA_LINKS.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#1E4E27] px-5 py-2 text-xs font-semibold text-[#FCFAF5] shadow-sm transition-colors active:bg-[#2B6334]"
        >
          <span>Abrir Play Store</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
