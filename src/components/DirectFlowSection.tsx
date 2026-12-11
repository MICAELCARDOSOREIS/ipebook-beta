"use client";

import { ArrowUpRight, CheckCircle2, Circle, RotateCcw, Share2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/MotionPrimitives";
import { BETA_LINKS, DIRECT_STEPS, type DirectStep } from "@/lib/betaLinks";

const STORAGE_KEY = "ipebook-beta-steps-v1";

const ACCENT_MAP: Record<
  DirectStep["accent"],
  {
    badge: string;
    borderHover: string;
    cta: string;
  }
> = {
  gold: {
    badge: "bg-[#F5B718] text-[#1D1406]",
    borderHover: "hover:border-[#D97706]",
    cta: "bg-[#F5B718] text-[#1D1406] hover:bg-[#eab012]",
  },
  foliage: {
    badge: "bg-[#1E4E27] text-[#FCFAF5]",
    borderHover: "hover:border-[#1E4E27]",
    cta: "bg-[#1E4E27] text-[#FCFAF5] hover:bg-[#2B6334]",
  },
  leather: {
    badge: "bg-[#58331F] text-[#FCFAF5]",
    borderHover: "hover:border-[#58331F]",
    cta: "bg-[#58331F] text-[#FCFAF5] hover:bg-[#6e4028]",
  },
};

type Progress = Record<string, boolean>;

function readProgress(raw: string | null): Progress {
  try {
    const saved = JSON.parse(raw ?? "{}");
    return Object.fromEntries(DIRECT_STEPS.map(({ id }) => [id, saved?.[id] === true]));
  } catch {
    return {};
  }
}

export function DirectFlowSection() {
  const [completed, setCompleted] = useState<Progress>({});
  const progress = useRef<Progress>({});
  const storageAvailable = useRef(true);
  const [shareStatus, setShareStatus] = useState("");

  const showProgress = useCallback((next: Progress) => {
    progress.current = next;
    setCompleted(next);
  }, []);

  const persist = useCallback((update: (current: Progress) => Progress) => {
    let current = progress.current;
    if (storageAvailable.current) {
      try {
        current = readProgress(window.localStorage.getItem(STORAGE_KEY));
      } catch {
        storageAvailable.current = false;
      }
    }

    const next = update(current);
    showProgress(next);
    if (storageAvailable.current) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        storageAvailable.current = false;
      }
    }
  }, [showProgress]);

  useEffect(() => {
    try {
      showProgress(readProgress(window.localStorage.getItem(STORAGE_KEY)));
    } catch {
      storageAvailable.current = false;
    }

    function syncProgress(event: StorageEvent) {
      if (storageAvailable.current && event.storageArea === window.localStorage && (event.key === STORAGE_KEY || event.key === null)) {
        showProgress(readProgress(event.newValue));
      }
    }

    function markOpenedStep(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== (event.type === "auxclick" ? 1 : 0)) return;
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      const step = DIRECT_STEPS.find(({ href }) => link?.href === href);
      if (step) persist((current) => current[step.id] ? current : { ...current, [step.id]: true });
    }

    window.addEventListener("storage", syncProgress);
    window.addEventListener("click", markOpenedStep);
    window.addEventListener("auxclick", markOpenedStep);
    return () => {
      window.removeEventListener("storage", syncProgress);
      window.removeEventListener("click", markOpenedStep);
      window.removeEventListener("auxclick", markOpenedStep);
    };
  }, [persist, showProgress]);

  function toggleStep(id: string) {
    persist((current) => ({ ...current, [id]: !current[id] }));
  }

  function resetProgress() {
    persist(() => ({}));
  }

  const handleShare = async () => {
    setShareStatus("");
    const shareUrl = BETA_LINKS.siteUrl;
    const shareData = {
      title: "IpêBook Beta Android — Piripiri, PI",
      text: "Entre no teste fechado do IpêBook na Play Store em 3 passos diretos:",
      url: shareUrl,
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareStatus("Link copiado!");
    } catch {
      setShareStatus("Não foi possível copiar. O endereço é beta.ipebook.app.");
    }
  };

  const doneCount = DIRECT_STEPS.filter((s) => completed[s.id]).length;
  const nextStepId = DIRECT_STEPS.find((step) => !completed[step.id])?.id;

  return (
    <section
      id="fluxo"
      tabIndex={-1}
      aria-labelledby="fluxo-titulo"
      className="relative z-10 bg-[#FCFAF5] py-14 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl" data-gsap="reveal-title">
            <p className="font-mono-tech mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#2B6334]">
              01 // Fluxo Direto de Acesso
            </p>
            <h2
              id="fluxo-titulo"
              className="font-editorial text-4xl font-bold leading-[1.02] tracking-tight text-[#18301D] sm:text-5xl md:text-6xl"
            >
              Três passos e você já está lendo no app.
            </h2>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-l border-[#D3C8B6] pl-5 md:flex-col md:items-end md:border-l-0 md:border-r md:pl-0 md:pr-5">
            <div>
              <span id="beta-progress-label" className="font-mono-tech block text-xs uppercase tracking-[0.18em] text-[#574F48]">
                Seu progresso
              </span>
              <div role="status" className="flex items-baseline gap-2">
                <span className="font-editorial text-3xl font-bold text-[#1E4E27]">
                  {doneCount}
                </span>
                <span className="font-mono-tech text-sm text-[#786F67]">
                  / {DIRECT_STEPS.length} concluídos
                </span>
              </div>
              <div
                role="progressbar"
                aria-labelledby="beta-progress-label"
                aria-valuemin={0}
                aria-valuemax={DIRECT_STEPS.length}
                aria-valuenow={doneCount}
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#E4DCCF]"
              >
                <div
                  className="h-full origin-left rounded-full bg-[#1E4E27] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out"
                  style={{ transform: `scaleX(${doneCount / DIRECT_STEPS.length})` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              {doneCount > 0 ? (
                <button
                  type="button"
                  onClick={resetProgress}
                  aria-label="Reiniciar progresso dos passos"
                  className="font-mono-tech inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E4DCCF] bg-[#FFFFFF] px-3 py-1 text-[11px] text-[#574F48] transition-colors hover:border-[#58331F] hover:text-[#58331F]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reiniciar
                </button>
              ) : null}

              <button
                type="button"
                onClick={handleShare}
                className="font-mono-tech inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E4DCCF] bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-medium text-[#1E4E27] transition-colors hover:border-[#1E4E27]"
              >
                <Share2 className="h-3 w-3" />
                Convidar amigo
              </button>
            </div>
            <p role="status" className="text-sm text-[#574F48]">{shareStatus}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:pb-14">
          {DIRECT_STEPS.map((step, idx) => {
            const theme = ACCENT_MAP[step.accent];
            const isDone = Boolean(completed[step.id]);
            const isNext = nextStepId === step.id;
            const staggerOffset =
              idx === 1 ? "lg:mt-6" : idx === 2 ? "lg:mt-12" : "";

            return (
              <article
                key={step.id}
                data-gsap="scrub-card"
                aria-current={isNext ? "step" : undefined}
                className={`group relative flex flex-col justify-between rounded-3xl border border-[#E4DCCF] bg-[#FFFFFF] p-7 shadow-sm transition-colors duration-300 ${staggerOffset} ${theme.borderHover} ${
                  isDone ? "ring-2 ring-[#F5B718]" : isNext && doneCount > 0 ? "ring-1 ring-[#B5C6B1]" : ""
                }`}
              >
                <div>
                  <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`font-mono-tech inline-flex h-10 items-center rounded-full px-4 text-xs font-semibold tracking-widest ${theme.badge}`}
                    >
                      PASSO {step.number}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleStep(step.id)}
                      aria-pressed={isDone}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#E4DCCF] bg-[#FCFAF5] px-3.5 py-1.5 text-xs font-semibold text-[#574F48] transition-colors hover:border-[#1E4E27] hover:text-[#18301D]"
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 className="beta-step-check h-3.5 w-3.5 text-[#1E4E27]" />
                          Feito
                        </>
                      ) : (
                        <>
                          <Circle className="h-3.5 w-3.5 text-[#786F67]" />
                          Concluí este passo
                        </>
                      )}
                    </button>
                  </div>

                  <p className="font-mono-tech mb-2 text-[11px] uppercase tracking-[0.2em] text-[#786F67]">
                    {step.eyebrow}
                  </p>
                  <h3 className="font-editorial mb-4 text-2xl font-bold leading-snug text-[#18301D] sm:text-[26px]">
                    {step.title}
                  </h3>
                  <p className="mb-8 text-sm leading-relaxed text-[#574F48] sm:text-[15px]">
                    {step.description}
                  </p>
                </div>

                <Magnetic className="w-full" strength={0.12}>
                  <a
                    href={step.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-200 ${theme.cta}`}
                  >
                    <span>{step.actionLabel}</span>
                    <span className={isNext && doneCount > 0 ? "beta-step-next" : undefined}>
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </Magnetic>
              </article>
            );
          })}
        </div>

        <p className="font-mono-tech mt-8 text-xs text-[#786F67]">
          Ao abrir um link, a etapa é marcada neste navegador. Conclua a ação no Google usando a mesma conta do seu Android nos três passos. Você pode desmarcar uma etapa a qualquer momento.
        </p>
      </div>
    </section>
  );
}
