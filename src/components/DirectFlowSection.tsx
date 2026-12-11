"use client";

import { useEffect, useState } from "react";
import { StepVisualGuide } from "@/components/VisualGuideSection";
import { BETA_LINKS, DIRECT_STEPS, VISUAL_GUIDE_STEPS } from "@/lib/betaLinks";

const STORAGE_KEY = "ipebook-beta-steps-v1";
const SECONDARY_ACTION = "inline-flex min-h-[44px] items-center rounded-full border border-[#D3C8B6] px-4 text-sm font-semibold text-[#18301D] hover:bg-[#F2EDE5]";

export function DirectFlowSection() {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [canShare, setCanShare] = useState(false);
  const [shareStatus, setShareStatus] = useState("");

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
      setCompleted(Object.fromEntries(DIRECT_STEPS.map(({ id }) => [id, saved?.[id] === true])));
    } catch {
      // O checklist também funciona durante a sessão sem acesso ao armazenamento.
    }
  }, []);

  function persist(next: Record<string, boolean>) {
    setCompleted(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // O estado da sessão já foi atualizado.
    }
  }

  async function shareLink() {
    setShareStatus("");
    try {
      await navigator.share({
        title: "IpêBook Beta Android",
        text: "Participe do teste fechado do IpêBook no Android.",
        url: BETA_LINKS.siteUrl,
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setShareStatus("Não foi possível compartilhar. Use “Copiar link”.");
    }
  }

  async function copyLink() {
    setShareStatus("");
    try {
      await navigator.clipboard.writeText(BETA_LINKS.siteUrl);
      setShareStatus("Link copiado.");
    } catch {
      setShareStatus("Não foi possível copiar. O endereço é beta.ipebook.app.");
    }
  }

  const nextStep = DIRECT_STEPS.find(({ id }) => !completed[id]);
  const doneCount = DIRECT_STEPS.filter(({ id }) => completed[id]).length;

  return (
    <section id="fluxo" tabIndex={-1} aria-labelledby="fluxo-titulo" className="bg-[#FCFAF5] py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <h2 id="fluxo-titulo" className="font-editorial text-4xl font-bold tracking-tight text-[#18301D] sm:text-5xl">
          Como instalar o beta
        </h2>
        <p className="mt-3 text-[#574F48]">Use a mesma conta Google do seu Android em todos os passos.</p>
        <p className="mt-1 text-sm text-[#574F48]">Se estiver no iPhone ou no computador, abra esta página no seu Android para instalar.</p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-sm text-[#574F48]">
            <strong className="text-[#18301D]">Minha lista de instalação</strong>
            {" · "}{doneCount} de {DIRECT_STEPS.length} concluídos
          </p>
          <button
            type="button"
            onClick={() => persist({})}
            disabled={doneCount === 0}
            className={`${SECONDARY_ACTION} disabled:opacity-50`}
          >
            Reiniciar lista
          </button>
        </div>

        <ol id="guia" className="mt-4 grid gap-4 lg:grid-cols-3">
          {DIRECT_STEPS.map((step) => {
            const isDone = completed[step.id] === true;
            const isNext = nextStep?.id === step.id;
            return (
              <li
                key={step.id}
                aria-current={isNext ? "step" : undefined}
                className={`flex flex-col rounded-3xl border bg-white p-5 md:p-6 ${isNext ? "border-[#1E4E27]" : "border-[#E4DCCF]"}`}
              >
                <p className="mb-2 text-sm font-semibold text-[#1E4E27]">
                  Passo {Number(step.number)}{isNext ? " · Próximo passo" : ""}
                </p>
                <h3 className="font-editorial text-2xl font-bold text-[#18301D]">{step.title}</h3>
                <p className="mb-4 mt-2 text-[#574F48]">{step.description}</p>
                <a
                  href={step.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-[#1E4E27] px-4 text-center text-sm font-semibold text-white hover:bg-[#2B6334]"
                >
                  {step.actionLabel}
                </a>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4">
                  <StepVisualGuide screens={step.guideScreens.map((index) => VISUAL_GUIDE_STEPS[index])} />
                  <label className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#18301D]">
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={(event) => persist({ ...completed, [step.id]: event.currentTarget.checked })}
                      className="size-4 accent-[#1E4E27]"
                    />
                    Concluído <span className="sr-only"> (passo {Number(step.number)})</span>
                  </label>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {canShare && <button type="button" onClick={shareLink} className={SECONDARY_ACTION}>Compartilhar convite</button>}
          <button type="button" onClick={copyLink} className={SECONDARY_ACTION}>Copiar link do beta</button>
          <p role="status" className="text-sm text-[#574F48]">{shareStatus}</p>
        </div>
      </div>
    </section>
  );
}
