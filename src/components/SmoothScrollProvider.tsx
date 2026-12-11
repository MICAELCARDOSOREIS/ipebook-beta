"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Integra rolagem suave Lenis com a coreografia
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

      // 1. Hero sticky recua suavemente enquanto o Manifesto desliza por cima
      gsap.to("[data-gsap='hero-inner']", {
        y: -40,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-beta-content]",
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

      void document.fonts?.ready.then(() => {
        ScrollTrigger.refresh();
      });

      return () => {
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
