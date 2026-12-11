import { DirectFlowSection } from "@/components/DirectFlowSection";
import { FaqAccordionSection } from "@/components/FaqAccordionSection";
import { MobileBetaBar } from "@/components/MobileBetaBar";
import {
  Magnetic,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { StudioCursor } from "@/components/StudioCursor";
import { HeroAtmosphere } from "@/components/HeroAtmosphere";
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
        <StudioCursor />

        <a href="#fluxo" className="sr-only z-50 rounded-xl bg-white p-4 font-semibold text-[#18301D] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Pular para as etapas de instalação
        </a>

        {/* Barra superior adaptativa (transparente na Hero, sólida ao rolar) */}
        <SiteHeader />

        {/* Wrapper Hero + Main garante que a Hero sticky saia antes do Footer */}
        <div className="relative">
          {/* HERO 100svh STICKY — Fica ancorada enquanto a folha branca sobe por cima */}
          <section
            id="topo"
            className="sticky top-0 z-[3] flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-6 pt-24 sm:px-6 sm:pb-8 sm:pt-28 md:px-12 md:pb-10"
          >
            <HeroAtmosphere />
            <div aria-hidden="true" className="hero-reading-wash pointer-events-none absolute inset-0" />
            <div data-gsap="hero-inner" className="relative flex flex-1 flex-col justify-between">
              <div className="my-auto grid grid-cols-1 items-end gap-8 pt-2 md:grid-cols-12 md:items-center">
                <div className="max-w-md md:col-span-6">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E4DCCF] bg-[#FCFAF5]/95 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1E4E27]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2B6334]" />
                    <span>Beta Android · Piripiri, PI</span>
                  </div>

                  <h1 className="font-editorial mb-3 text-[clamp(2rem,7.6vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#2D241E]">
                    Teste o IpêBook no Android
                  </h1>
                  <p className="font-medium leading-relaxed text-[#4D4740]">
                    Encontre livros para comprar, trocar ou receber em doação em Piripiri e região.
                    Experimente o app e conte pra gente como foi.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4D4740]">
                    Use a <strong>mesma conta Google do seu Android</strong> do grupo até a instalação.
                  </p>
                  <div className="mt-5 flex flex-col items-start gap-2">
                    <Magnetic strength={0.18} className="w-full sm:w-auto">
                      <a
                        href={BETA_LINKS.groupUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#F5B718] px-6 py-3 text-center text-sm font-bold text-[#1D1406] shadow-sm transition-colors hover:bg-[#EAAE16]"
                      >
                        Entrar no grupo de testadores
                      </a>
                    </Magnetic>
                    <a
                      href={BETA_LINKS.testingOptInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#1E4E27] underline underline-offset-4"
                    >
                      Já entrei no grupo: aceitar convite
                    </a>
                    <a href="#fluxo" className="inline-flex min-h-[44px] items-center text-sm text-[#4D4740] underline underline-offset-4">
                      Ver as etapas de instalação
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 sm:pt-6">
                <p aria-hidden="true" className="animate-hero-line select-none text-[clamp(3.6rem,15vw,11.5rem)] font-bold leading-[0.98] tracking-[-0.045em] text-[#58331F]">
                  IpêBook
                </p>
              </div>
            </div>
          </section>

          {/* BLOCO EDITORIAL SÓLIDO (z-10) — Sobe sobre a Hero e revela o Footer ao final */}
          <main data-beta-content className="relative z-10 bg-[#FCFAF5] shadow-[0_-20px_50px_rgba(28,36,30,0.08)]">
          <DirectFlowSection />

          <section id="testar" tabIndex={-1} aria-labelledby="testar-titulo" className="border-y border-[#E4DCCF] bg-[#F2EDE5] py-14 md:py-20">
            <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 md:px-10">
              <div>
                <h2 id="testar-titulo" className="font-editorial text-4xl font-bold tracking-tight text-[#18301D]">
                  O que testar no IpêBook
                </h2>
                <p className="mt-3 text-[#574F48]">
                  Depois de instalar, experimente estas ações e conte onde precisou de ajuda.
                </p>
                <ol className="mt-5 list-decimal space-y-2 pl-5 text-[#18301D]">
                  <li>Busque um livro pelo título e abra um resultado.</li>
                  <li>Experimente cadastrar um livro pelo ISBN e confira os dados preenchidos.</li>
                  <li>Abra um anúncio e veja como salvar nos favoritos ou iniciar uma conversa, se tiver interesse no livro.</li>
                </ol>
              </div>
              <div className="self-center rounded-3xl border border-[#E4DCCF] bg-[#FCFAF5] p-6">
                <h3 className="font-editorial text-2xl font-bold text-[#18301D]">Conte como foi o teste</h3>
                <p className="mt-2 text-[#574F48]">
                  Diga o que você tentou fazer, o que aconteceu e qual Android usou. Se quiser, sugira uma melhoria.
                </p>
                <a href={BETA_LINKS.feedbackUrl} className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-[#1E4E27] px-5 font-semibold text-white hover:bg-[#2B6334]">
                  Enviar feedback por e-mail
                </a>
              </div>
            </div>
          </section>

          {/* MANIFESTO */}
          <section
            id="manifesto" tabIndex={-1}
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

          {/* 03 — PILARES EM 3 COLUNAS EDITORIAIS (00:11 do vídeo) */}
          <section
            id="pilares" tabIndex={-1}
            aria-labelledby="pilares-titulo"
            className="border-t border-[#E4DCCF] bg-[#FCFAF5] py-20 md:py-28"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-12">
              <h2 id="pilares-titulo" className="font-editorial mb-10 text-4xl font-bold tracking-tight text-[#18301D]">
                Por que testar o IpêBook
              </h2>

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

        {/* RODAPÉ */}
        <footer className="relative z-[2] flex min-h-[60svh] flex-col justify-between px-5 pb-24 pt-16 sm:px-6 md:min-h-[76vh] md:px-12 md:pb-10 md:pt-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-editorial text-4xl font-bold leading-[1.05] tracking-tight text-[#58331F] sm:text-5xl">
                Pronto para testar o IpêBook no seu Android?
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm md:col-span-7">
              <div>
                <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.18em] text-[#786F67]">
                  Navegação
                </p>
                <ul className="space-y-1.5 font-medium text-[#2D241E]">
                  <li><a href="#topo" className="hover:text-[#1E4E27]">Início</a></li>
                  <li><a href="#manifesto" className="hover:text-[#1E4E27]">O App</a></li>
                  <li><a href="#fluxo" className="hover:text-[#1E4E27]">Fluxo</a></li>
                  <li><a href="#testar" className="hover:text-[#1E4E27]">O que testar</a></li>
                  <li><a href="#duvidas" className="hover:text-[#1E4E27]">Ajuda</a></li>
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
