"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

type FaqItem = {
  id: string;
  question: string;
  answer: string;
  actionLabel?: string;
  actionHref?: string;
};

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "conta-google",
    question: "Aparece “Item não encontrado” ou “App não disponível” na Play Store",
    answer:
      "Isso acontece quando a Play Store do celular está usando um Gmail diferente do que entrou no Grupo de Testadores. Confira no aplicativo da Play Store (ícone do perfil no canto superior direito) se a conta ativa é exatamente a mesma.",
  },
  {
    id: "propagacao",
    question: "Acabei de entrar no grupo, mas o link do teste ainda não liberou",
    answer:
      "Após clicar em “Participar do grupo”, o Google pode levar de 2 a 5 minutos para sincronizar a permissão na Play Store. Aguarde um instante, feche completamente a Play Store e abra o passo 02 novamente.",
  },
  {
    id: "suporte",
    question: "Ainda deu erro ou quero enviar feedback sobre o app",
    answer:
      "Fale direto com a equipe do IpêBook informando o modelo do seu Android e em qual passo parou. Respondemos rápido para liberar seu acesso.",
    actionLabel: "Enviar e-mail para ipebook738@gmail.com",
    actionHref: "mailto:ipebook738@gmail.com?subject=Ajuda%20Beta%20Ip%C3%AABook",
  },
];

export function FaqAccordionSection() {
  const [openId, setOpenId] = useState<string | null>("conta-google");

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-titulo"
      className="border-t border-[#E4DCCF] bg-[#FFFFFF] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-12 md:px-12">
        <div className="md:col-span-4" data-gsap="reveal-title">
          <p className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
            04 // Suporte Rápido
          </p>
          <h2
            id="duvidas-titulo"
            className="font-editorial text-3xl font-bold leading-tight tracking-tight text-[#18301D] sm:text-4xl"
          >
            Deu erro na Play Store?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#574F48]">
            Respostas diretas para os 3 casos mais comuns ao entrar no teste fechado.
          </p>
        </div>

        <div className="divide-y divide-[#E4DCCF] border-y border-[#E4DCCF] md:col-span-8">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-base font-semibold text-[#18301D] sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D3C8B6] text-[#58331F] transition-transform duration-[450ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isOpen ? "rotate-45 bg-[#F2EDE5]" : "rotate-0 bg-[#FCFAF5]"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-[480ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 text-sm leading-relaxed text-[#574F48] sm:text-[15px]">
                      {item.answer}
                    </p>
                    {item.actionHref && item.actionLabel ? (
                      <a
                        href={item.actionHref}
                        className="mt-3 inline-flex min-h-[40px] items-center text-xs font-semibold text-[#1E4E27] underline underline-offset-4 hover:text-[#2B6334]"
                      >
                        {item.actionLabel}
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
