import { ArrowDown, ArrowUpRight } from "lucide-react";
import { DirectFlowSection } from "@/components/DirectFlowSection";
import { FaqAccordionSection } from "@/components/FaqAccordionSection";
import { MobileBetaBar } from "@/components/MobileBetaBar";
import {
  Magnetic,
  Reveal,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { StudioCursor } from "@/components/StudioCursor";
import { HeroAtmosphere } from "@/components/HeroAtmosphere";
import { VisualGuideSection } from "@/components/VisualGuideSection";
import { BETA_LINKS } from "@/lib/betaLinks";

const EDITORIAL_PILLARS = [
  {
    title: "Troca, venda e doação.",
    description:
      "Cadastre livros pelo código ISBN em segundos, defina seu preço ou proponha trocas diretas sem intermediários e sem taxas.",
    includes: ["Cadastro por ISBN", "Venda direta", "Troca entre leitores", "Doação comunitária"],
  },
  {
    title: "Encontros em Piripiri.",
    description:
      "Combine a entrega em praças, escolas ou cafés da cidade com confirmação presencial por QR Code para segurança dos dois lados.",
    includes: ["Locais públicos", "Confirmação por QR Code", "Chat integrado", "Sem frete"],
  },
  {
    title: "Leitores fundadores.",
    description:
      "Inaugure a estante de Piripiri e Batalha no teste fechado Android e ajude a lapidar o app antes do lançamento aberto.",
    includes: ["Beta Google Play", "Acesso imediato", "Grupo de testadores", "Suporte direto"],
  },
] as const;

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#FCFAF5] text-[#1C241E]">
        <ScrollProgressBar />
        <HeroAtmosphere />
        <StudioCursor />

        <a href="#fluxo" className="sr-only z-50 rounded-xl bg-white p-4 font-semibold text-[#18301D] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Pular para as etapas de instalação
        </a>

        {/* Barra superior adaptativa (transparente na Hero, sólida ao rolar) */}
        <SiteHeader />

        {/* Tag vertical fixa na borda direita */}
        <a
          href="#fluxo"
          aria-label="Ir para o fluxo do beta em Piripiri"
          className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-6 bg-[#1E4E27] px-3 py-5 text-[#FCFAF5] shadow-lg transition-colors hover:bg-[#2B6334] md:flex"
        >
          <span className="text-sm font-bold tracking-tight text-[#F5B718]">I.</span>
          <span
            className="font-mono-tech text-[10px] uppercase tracking-[0.22em]"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Beta Piripiri
          </span>
        </a>

        {/* Wrapper Hero + Main garante que a Hero sticky saia antes do Footer */}
        <div className="relative">
          {/* HERO 100svh STICKY — Fica ancorada enquanto a folha branca sobe por cima */}
          <section
            id="topo"
            className="beta-hero relative z-[3] flex min-h-[100svh] flex-col justify-end px-5 sm:px-6 md:px-12"
          >
            <div aria-hidden="true" className="hero-reading-wash pointer-events-none absolute inset-0" />
            <div data-gsap="hero-inner" className="relative flex min-w-0 flex-1 flex-col justify-between">
              <div className="beta-hero-content my-auto grid min-w-0 grid-cols-1 items-end md:grid-cols-12 md:items-center">
                <div className="max-w-md md:col-span-6">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E4DCCF] bg-[#FCFAF5]/95 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1E4E27]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2B6334]" />
                    <span>Beta Android · Piripiri, PI</span>
                  </div>

                  <Reveal delayMs={120} yOffset={18}>
                    <h1 className="beta-hero-title font-editorial mb-3 font-bold leading-[1.08] tracking-[-0.035em] text-[#2D241E]">
                      Entre no beta fechado do IpêBook.
                    </h1>
                  </Reveal>

                  <Reveal delayMs={200} yOffset={20}>
                    <p className="text-sm font-medium leading-relaxed text-[#4D4740] sm:text-base">
                      O app comunitário de troca, venda e doação de livros de Piripiri,
                      com acesso direto ao beta fechado Android.
                    </p>
                  </Reveal>

                  <Reveal delayMs={280} yOffset={16}>
                    <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                      <Magnetic strength={0.18} className="w-full sm:w-auto">
                        <a
                          href="#fluxo"
                          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[#F5B718] bg-[#F5B718] px-6 py-3 text-sm font-bold text-[#1D1406] shadow-[0_8px_24px_rgba(88,51,31,0.12)] transition-[background-color,transform,box-shadow] duration-150 hover:bg-[#EAAE16] hover:shadow-[0_10px_28px_rgba(88,51,31,0.18)] motion-safe:active:scale-[0.96] sm:w-auto"
                        >
                          <span>Entrar no beta em 3 passos</span>
                          <ArrowDown className="h-3.5 w-3.5" />
                        </a>
                      </Magnetic>
                      <a
                        href={BETA_LINKS.webAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-2 py-2 text-xs font-medium text-[#1E4E27] transition-colors hover:underline sm:justify-start"
                      >
                        <span>ipebook.app</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </Reveal>
                </div>

                {/* Resumo editorial rápido e clicável à direita no desktop */}
                <div className="hidden md:col-span-6 md:col-start-7 md:block lg:col-span-5 lg:col-start-8">
                  <Reveal delayMs={240} yOffset={20}>
                    <div className="beta-hero-quick rounded-3xl border border-[#E4DCCF] bg-[#FCFAF5]/94 shadow-[0_16px_48px_rgba(88,51,31,0.07)] backdrop-blur-sm">
                      <p className="font-mono-tech mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#786F67]">
                        Acesso rápido · 3 etapas
                      </p>
                      <ol className="space-y-1 text-sm">
                        <li>
                          <a
                            href={BETA_LINKS.groupUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between rounded-xl border-b border-[#E4DCCF] px-2 py-2.5 transition-colors hover:bg-[#F2EDE5]"
                          >
                            <span className="font-medium text-[#1C241E] group-hover:text-[#58331F]">
                              01 · Entrar no grupo de testadores
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#D97706] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </li>
                        <li>
                          <a
                            href={BETA_LINKS.testingOptInUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between rounded-xl border-b border-[#E4DCCF] px-2 py-2.5 transition-colors hover:bg-[#F2EDE5]"
                          >
                            <span className="font-medium text-[#1C241E] group-hover:text-[#1E4E27]">
                              02 · Aceitar convite no Google Play
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#1E4E27] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </li>
                        <li>
                          <a
                            href={BETA_LINKS.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between rounded-xl px-2 py-2.5 transition-colors hover:bg-[#F2EDE5]"
                          >
                            <span className="font-medium text-[#1C241E] group-hover:text-[#58331F]">
                              03 · Baixar na Play Store
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#58331F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </li>
                      </ol>
                    </div>
                  </Reveal>
                </div>
              </div>

              <div className="beta-hero-wordmark-wrap">
                <p aria-hidden="true" className="beta-hero-wordmark animate-hero-line select-none font-bold leading-[0.98] tracking-[-0.045em] text-[#58331F]">
                  IpêBook
                </p>
              </div>
            </div>
          </section>

          {/* BLOCO EDITORIAL SÓLIDO (z-10) — Sobe sobre a Hero e revela o Footer ao final */}
          <main className="relative z-10 bg-[#FCFAF5] shadow-[0_-20px_50px_rgba(28,36,30,0.08)]">
          {/* MANIFESTO */}
          <section
            id="manifesto"
            tabIndex={-1}
            data-gsap="manifesto-wipe"
            aria-label="Sobre o IpêBook"
            className="border-t border-[#E4DCCF] bg-[#FFFFFF] py-20 md:py-28"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-12 md:px-12">
              <div className="md:col-span-3">
                <a
                  href="#pilares"
                  className="inline-block border-b border-[#58331F] pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#58331F] transition-colors hover:text-[#1E4E27]"
                >
                  O App
                </a>
              </div>

              <div className="md:col-span-9" data-gsap="reveal-title">
                <div className="text-2xl font-medium leading-[1.32] tracking-tight text-[#1C241E] sm:text-3xl md:text-[36px]">
                  <span className="float-none mb-6 mr-0 block w-full max-w-[240px] overflow-hidden rounded-2xl border border-[#E4DCCF] bg-[#F2EDE5] p-3 shadow-sm sm:float-left sm:mb-3 sm:mr-7 sm:w-[220px]">
                    <img
                      src="/images/ilustracao-classicos.webp"
                      alt="Miniatura dos livros clássicos do IpêBook"
                      className="h-auto w-full object-contain"
                    />
                  </span>
                  Somos uma plataforma comunitária feita para leitores de Piripiri e
                  região. Reunimos troca, venda e doação sem taxas, cadastro rápido por
                  ISBN e encontros presenciais confirmados por QR Code — agora com
                  acesso direto ao beta fechado Android na Google Play Store.
                </div>
              </div>
            </div>
          </section>

          {/* 01 — FLUXO DIRETO */}
          <DirectFlowSection />

          {/* 02 — VITRINE HORIZONTAL (GUIA VISUAL) */}
          <VisualGuideSection />

          {/* 03 — PILARES EM 3 COLUNAS EDITORIAIS (00:11 do vídeo) */}
          <section
            id="pilares"
            tabIndex={-1}
            aria-labelledby="pilares-titulo"
            className="border-t border-[#E4DCCF] bg-[#FCFAF5] py-20 md:py-28"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-12">
              <p
                id="pilares-titulo"
                className="font-mono-tech mb-12 text-xs font-semibold uppercase tracking-[0.22em] text-[#2B6334]"
              >
                03 // Por que testar o IpêBook
              </p>

              <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
                {EDITORIAL_PILLARS.map((pillar) => (
                  <article key={pillar.title} className="flex flex-col justify-between">
                    <div>
                      <h3 className="font-editorial mb-4 text-3xl font-bold tracking-tight text-[#18301D] sm:text-4xl">
                        {pillar.title}
                      </h3>
                      <p className="mb-10 text-sm leading-relaxed text-[#574F48] sm:text-base">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="border-t border-[#D3C8B6] pt-5">
                      <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.16em] text-[#786F67]">
                        Inclui
                      </p>
                      <ul className="space-y-1.5 text-sm font-medium text-[#1C241E]">
                        {pillar.includes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 04 — DÚVIDAS RÁPIDAS */}
          <FaqAccordionSection />
        </main>
        </div>

        {/* RODAPÉ CINEMATOGRÁFICO SOBRE A SEDA LÍQUIDA (00:12–00:13 do vídeo) */}
        <footer className="relative z-[2] flex min-h-[60svh] flex-col justify-between px-5 pb-24 pt-16 sm:px-6 md:min-h-[76vh] md:px-12 md:pb-10 md:pt-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-editorial text-4xl font-bold leading-[1.05] tracking-tight text-[#58331F] sm:text-5xl">
                Pronto para testar o IpêBook no seu Android?
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3 md:col-span-7">
              <div>
                <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.18em] text-[#786F67]">
                  Navegação
                </p>
                <ul className="space-y-1.5 font-medium text-[#2D241E]">
                  <li><a href="#topo" className="hover:text-[#1E4E27]">Início</a></li>
                  <li><a href="#manifesto" className="hover:text-[#1E4E27]">O App</a></li>
                  <li><a href="#fluxo" className="hover:text-[#1E4E27]">Fluxo</a></li>
                  <li><a href="#guia" className="hover:text-[#1E4E27]">Guia Visual</a></li>
                </ul>
              </div>

              <div>
                <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.18em] text-[#786F67]">
                  Acesso Beta
                </p>
                <ul className="space-y-1.5 font-medium text-[#2D241E]">
                  <li>
                    <a
                      href={BETA_LINKS.groupUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1E4E27]"
                    >
                      Grupo Google
                    </a>
                  </li>
                  <li>
                    <a
                      href={BETA_LINKS.testingOptInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1E4E27]"
                    >
                      Aceitar Convite
                    </a>
                  </li>
                  <li>
                    <a
                      href={BETA_LINKS.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1E4E27]"
                    >
                      Play Store
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.18em] text-[#786F67]">
                  Suporte
                </p>
                <ul className="space-y-1.5 font-medium text-[#2D241E]">
                  <li>
                    <a href={BETA_LINKS.supportUrl} className="break-all hover:text-[#1E4E27]">
                      ipebook738@gmail.com
                    </a>
                  </li>
                  <li>
                    <a
                      href={BETA_LINKS.webAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1E4E27]"
                    >
                      ipebook.app
                    </a>
                  </li>
                  <li className="text-[#574F48]">Piripiri, PI</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-14">
            <p className="select-none text-[clamp(4.4rem,18vw,13.5rem)] font-bold leading-[0.84] tracking-[-0.045em] text-[#58331F]/90">
              IpêBook
            </p>
          </div>
        </footer>

        <MobileBetaBar />
      </div>
    </SmoothScrollProvider>
  );
}
