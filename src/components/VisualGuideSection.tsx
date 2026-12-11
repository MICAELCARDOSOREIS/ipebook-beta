"use client";

import { useRef, useState } from "react";
import { type VisualGuideStep } from "@/lib/betaLinks";

export function StepVisualGuide({ screens }: { screens: readonly VisualGuideStep[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState(0);
  const screen = screens[selected];

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setSelected(0);
          dialog.current?.showModal();
        }}
        className="min-h-[44px] text-sm font-medium text-[#1E4E27] underline underline-offset-4"
      >
        {screens.length > 1 ? "Ver imagens deste passo" : "Ver imagem deste passo"}
      </button>
      <dialog
        ref={dialog}
        aria-label="Guia visual de instalação"
        onClose={() => trigger.current?.focus()}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl rounded-3xl border border-[#E4DCCF] bg-[#FCFAF5] p-4 text-[#18301D] backdrop:bg-black/65 md:p-6"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-editorial text-xl font-bold">{screen.title}</h4>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className="min-h-[44px] px-3 font-semibold underline underline-offset-4">
            Fechar
          </button>
        </div>
        <p className="mb-4 text-[#574F48]">{screen.description}</p>
        <a href={screen.image} target="_blank" rel="noopener noreferrer" aria-label={`Abrir imagem original: ${screen.title}`}>
          <img src={screen.image} alt={screen.alt} loading="lazy" className="mx-auto max-h-[57dvh] w-full object-contain" />
        </a>
        {screens.length > 1 && (
          <nav aria-label="Imagens do passo" className="mt-3 flex flex-wrap justify-center gap-2">
            {screens.map((item, index) => (
              <button
                key={item.number}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className="min-h-[44px] rounded-full border border-[#D3C8B6] px-4 text-sm aria-pressed:bg-[#F5B718]"
              >
                Imagem {index + 1}
              </button>
            ))}
          </nav>
        )}
      </dialog>
    </>
  );
}
