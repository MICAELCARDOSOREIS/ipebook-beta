"use client";

import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { VISUAL_GUIDE_STEPS } from "@/lib/betaLinks";

export function VisualGuideSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const originRectRef = useRef<DOMRect | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useLayoutEffect(() => {
    if (modalIndex === null) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>("[data-close-dialog]")?.focus();
    return () => {
      if (dialog.open) dialog.close();
      triggerRef.current?.focus();
    };
  }, [modalIndex !== null]);

  useEffect(() => {
    if (modalIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setModalIndex((prev) =>
          prev === null ? null : (prev + 1) % VISUAL_GUIDE_STEPS.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setModalIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + VISUAL_GUIDE_STEPS.length) % VISUAL_GUIDE_STEPS.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalIndex]);

  // Transição suave ao trocar a tela em destaque
  useLayoutEffect(() => {
    if (!spotlightRef.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    gsap.fromTo(
      spotlightRef.current,
      { opacity: 0.25, y: 14 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power4.out" },
    );
  }, [selectedIdx]);

  // Shared Element / Layout Transition (FLIP) ao expandir a miniatura
  useLayoutEffect(() => {
    if (modalIndex === null || !modalRef.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const modalEl = modalRef.current;
    const origin = originRectRef.current;

    if (origin) {
      const target = modalEl.getBoundingClientRect();
      const dx = origin.left + origin.width / 2 - (target.left + target.width / 2);
      const dy = origin.top + origin.height / 2 - (target.top + target.height / 2);
      const sx = origin.width / Math.max(1, target.width);
      const sy = origin.height / Math.max(1, target.height);

      gsap.fromTo(
        modalEl,
        {
          x: dx,
          y: dy,
          scaleX: sx,
          scaleY: sy,
          opacity: 0.4,
          borderRadius: "1.25rem",
        },
        {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    } else {
      gsap.fromTo(
        modalEl,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" },
      );
    }
  }, [modalIndex]);

  const openModal = (idx: number) => {
    const thumbEl = thumbRefs.current[idx];
    originRectRef.current = thumbEl ? thumbEl.getBoundingClientRect() : null;
    triggerRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    setModalIndex(idx);
  };

  const closeModal = () => setModalIndex(null);

  const current = VISUAL_GUIDE_STEPS[selectedIdx];
  const modalStep = modalIndex !== null ? VISUAL_GUIDE_STEPS[modalIndex] : null;

  return (
    <section
      id="guia"
      tabIndex={-1}
      aria-labelledby="guia-titulo"
      className="relative z-10 overflow-hidden border-t border-[#E4DCCF] bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Linha superior estilo vitrine CRZ.STUDIO (00:08–00:10 do vídeo) */}
        <div
          ref={spotlightRef}
          className="mb-14 grid grid-cols-1 gap-8 border-b border-[#E4DCCF] pb-12 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#58331F]">
              02 // Guia Visual · Tela {current.number} / 04
            </p>
            <p className="text-xs leading-relaxed text-[#786F67]">
              Passo a passo com telas reais marcadas. Selecione uma miniatura
              abaixo ou amplie para ver os detalhes.
            </p>
          </div>

          <div className="md:col-span-8">
            <h2
              id="guia-titulo"
              className="font-editorial mb-4 text-3xl font-bold leading-tight tracking-tight text-[#18301D] sm:text-4xl md:text-5xl"
            >
              {current.title}
            </h2>
            <p className="mb-7 max-w-2xl text-base leading-relaxed text-[#574F48] sm:text-lg">
              {current.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openModal(selectedIdx)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1E4E27] px-5 py-2.5 text-xs font-semibold text-[#FCFAF5] transition-colors hover:bg-[#2B6334]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Ampliar tela {current.number}</span>
              </button>

              {current.actionLabel && current.href ? (
                <a
                  href={current.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#58331F] pb-0.5 text-xs font-semibold text-[#58331F] transition-colors hover:text-[#1E4E27]"
                >
                  <span>{current.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* Carrossel swipeável no mobile + faixa horizontal no desktop */}
        <div
          data-gsap="horizontal-strip"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-4"
        >
          {VISUAL_GUIDE_STEPS.map((step, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={step.number}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                onDoubleClick={() => openModal(idx)}
                aria-pressed={isSelected}
                className={`group flex w-[76vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border text-left transition-all duration-[650ms] ease-[cubic-bezier(0.23,1,0.32,1)] sm:w-[46vw] md:w-auto ${
                  isSelected
                    ? "border-[#1E4E27] bg-[#F2EDE5] shadow-md ring-1 ring-[#1E4E27]"
                    : "border-[#E4DCCF] bg-[#FCFAF5] hover:border-[#58331F]"
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F2EDE5] p-3">
                  <img
                    src={step.image}
                    alt={step.alt}
                    loading="lazy"
                    className="h-full w-full object-contain will-change-transform transition-transform duration-[650ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[#E4DCCF] px-4 py-3">
                  <span className="truncate text-xs font-semibold text-[#18301D]">
                    {step.title}
                  </span>
                  <span className="font-mono-tech shrink-0 text-[11px] font-semibold text-[#58331F]">
                    {step.number}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Shared Element Modal */}
      {modalStep && modalIndex !== null ? (
        <dialog
          ref={dialogRef}
          aria-label={`Passo ${modalStep.number}: ${modalStep.title}`}
          className="fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none items-center justify-center border-0 bg-transparent p-4 backdrop:bg-[#18301D]/75 backdrop:backdrop-blur-sm open:flex"
          onCancel={(e) => {
            e.preventDefault();
            closeModal();
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            ref={modalRef}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#E4DCCF] bg-[#FCFAF5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4DCCF] px-6 py-4">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#58331F]">
                  Tela {modalStep.number} de 04
                </p>
                <h3 className="font-editorial text-lg font-bold text-[#18301D] sm:text-xl">
                  {modalStep.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                data-close-dialog
                aria-label="Fechar ampliação"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D3C8B6] bg-[#FFFFFF] text-[#1C241E] transition-colors hover:border-[#1E4E27] hover:text-[#1E4E27]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#F2EDE5] p-4">
              <img
                src={modalStep.image}
                alt={modalStep.alt}
                className="max-h-[52vh] w-auto rounded-xl object-contain sm:max-h-[65vh]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DCCF] px-6 py-4">
              <p className="max-w-xl text-xs leading-relaxed text-[#574F48] sm:text-sm">
                {modalStep.description}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    originRectRef.current = null;
                    setModalIndex(
                      (modalIndex - 1 + VISUAL_GUIDE_STEPS.length) %
                        VISUAL_GUIDE_STEPS.length,
                    );
                  }}
                  aria-label="Tela anterior"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D3C8B6] bg-[#FFFFFF] text-[#1C241E] hover:border-[#1E4E27]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    originRectRef.current = null;
                    setModalIndex(
                      (modalIndex + 1) % VISUAL_GUIDE_STEPS.length,
                    );
                  }}
                  aria-label="Próxima tela"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D3C8B6] bg-[#FFFFFF] text-[#1C241E] hover:border-[#1E4E27]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </dialog>
      ) : null}
    </section>
  );
}
