"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/MotionPrimitives";

const NAV_ITEMS = [
  { label: "Instalação", href: "#fluxo" },
  { label: "O que testar", href: "#testar" },
  { label: "Sobre o app", href: "#manifesto" },
  { label: "Ajuda", href: "#duvidas" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          setMobileOpen(false);
          menuButton.current?.focus();
        }
      }}
      className={`fixed left-0 right-0 top-0 z-40 px-6 transition-all duration-300 md:px-12 ${
        scrolled || mobileOpen
          ? "border-b border-[#E4DCCF] bg-[#FCFAF5]/95 py-3.5 backdrop-blur-md"
          : "bg-transparent py-5 md:py-6"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <a
          href="#topo"
          onClick={() => setMobileOpen(false)}
          className="text-xl font-bold tracking-tight text-[#58331F] sm:text-2xl"
        >
          IpêBook
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 rounded-full border border-[#E4DCCF] bg-[#FCFAF5]/85 px-2 py-1.5 backdrop-blur-sm md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#3C302A] transition-colors duration-200 hover:bg-[#F2EDE5] hover:text-[#1E4E27]"
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Magnetic>
            <a
              href="#fluxo"
              className="hidden items-center gap-2 rounded-full bg-[#58331F] px-4 py-2 text-xs font-semibold text-[#FCFAF5] shadow-sm transition-colors hover:bg-[#6E4028] min-[380px]:inline-flex sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>Como instalar</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            ref={menuButton}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D3C8B6] bg-[#FFFFFF] text-[#3C302A] transition-colors hover:border-[#58331F] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
        <nav
          id="menu-mobile"
          aria-label="Navegação mobile"
          hidden={!mobileOpen}
          className={mobileOpen ? "mt-4 flex flex-col gap-1 border-t border-[#E4DCCF] pt-3 md:hidden" : "hidden"}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between min-h-[44px] rounded-xl px-3 py-2.5 text-sm font-medium text-[#1C241E] transition-colors hover:bg-[#F2EDE5]"
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
    </header>
  );
}
