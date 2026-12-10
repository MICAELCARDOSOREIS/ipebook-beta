"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Integra rolagem suave Lenis (inclusive para âncoras #) com a coreografia
 * exata do vídeo de referência crz.studio: Hero sticky sob cortina, títulos
 * com wipe horizontal e paralaxe suave.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const onAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement | null)?.closest("a[href^='#']");
        if (!anchor) return;
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, {
          duration: 1.35,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      };
      document.addEventListener("click", onAnchorClick);

      // 1. Hero sticky recua suavemente enquanto o Manifesto desliza por cima
      gsap.to("[data-gsap='hero-inner']", {
        y: -40,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-gsap='manifesto-wipe']",
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });

      // 2. Títulos editoriais com wipe horizontal crz.studio (clip-path inset + deslocamento)
      gsap.utils.toArray<HTMLElement>("[data-gsap='reveal-title']").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0, clipPath: "inset(0 100% 0 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(-0.12em -0.35em)",
            duration: 1.05,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      // 3. Scroll-Linked Reveal / Scrubbing nos cartões do fluxo
      const isDesktop = window.innerWidth >= 768;
      gsap.utils.toArray<HTMLElement>("[data-gsap='scrub-card']").forEach((el, idx) => {
        const fromX = isDesktop ? (idx % 2 === 0 ? -18 : 18) : 0;
        gsap.fromTo(
          el,
          {
            opacity: 0.3,
            scale: 0.94,
            x: fromX,
            y: 32,
          },
          {
            opacity: 1,
            scale: 1,
            x: 0,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 58%",
              scrub: 0.6,
            },
          },
        );
      });

      // 4. Faixa horizontal de miniaturas desliza suavemente com o scroll (apenas desktop)
      if (isDesktop) {
        gsap.fromTo(
          "[data-gsap='horizontal-strip']",
          { x: 40 },
          {
            x: -40,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-gsap='horizontal-strip']",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      }

      void document.fonts?.ready.then(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        document.removeEventListener("click", onAnchorClick);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return <>{children}</>;
}
