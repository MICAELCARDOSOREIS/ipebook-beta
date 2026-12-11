"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { BETA_LINKS } from "@/lib/betaLinks";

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
      "Confira a conta ativa no ícone de perfil da Play Store. Use a mesma conta com que você entrou no grupo e confirme que aceitou o convite do teste antes de abrir a loja.",
  },
  {
    id: "propagacao",
    question: "Acabei de entrar no grupo, mas o link do teste ainda não liberou",
    answer:
      "Confira no Google Grupos se sua participação foi confirmada. Abra o convite novamente usando a mesma conta. Se o acesso continuar indisponível, entre em contato com a equipe.",
  },
  {
    id: "suporte",
    question: "Ainda não consigo instalar",
    answer:
      "Conte em qual passo parou, qual mensagem apareceu e o modelo do seu Android.",
    actionLabel: "Pedir ajuda por e-mail",
    actionHref: BETA_LINKS.supportUrl,
  },
];

export function FaqAccordionSection() {
  const [openId, setOpenId] = useState<string | null>("conta-google");

  return (
    <section
      id="duvidas"
      tabIndex={-1}
      aria-labelledby="duvidas-titulo"
      className="border-t border-[#E4DCCF] bg-[#FFFFFF] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-12 md:px-12">
        <div className="md:col-span-4">
          <p className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
            Ajuda para instalar
          </p>
          <h2
            id="duvidas-titulo"
            className="font-editorial text-3xl font-bold leading-tight tracking-tight text-[#18301D] sm:text-4xl"
          >
            Deu erro na Play Store?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#574F48]">
            Confira o que fazer se o grupo, o convite ou a Play Store não liberar o acesso.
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
                  aria-controls={`resposta-${item.id}`}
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

                <div id={`resposta-${item.id}`} hidden={!isOpen}>
                  <p className="pt-3 text-sm leading-relaxed text-[#574F48] sm:text-[15px]">
                    {item.answer}
                  </p>
                  {item.actionHref && item.actionLabel ? (
                    <a
                      href={item.actionHref}
                      className="mt-3 inline-flex min-h-[44px] items-center text-xs font-semibold text-[#1E4E27] underline underline-offset-4 hover:text-[#2B6334]"
                    >
                      {item.actionLabel}
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
