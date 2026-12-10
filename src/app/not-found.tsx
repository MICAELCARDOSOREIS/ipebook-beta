import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-[#FCFAF5] px-6 text-center text-[#1C241E]">
      <p className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
        Erro 404
      </p>
      <h1 className="font-editorial mb-4 text-4xl font-bold tracking-tight text-[#58331F] sm:text-5xl">
        Página não encontrada.
      </h1>
      <p className="mb-8 max-w-md text-sm leading-relaxed text-[#574F48] sm:text-base">
        Esse endereço não faz parte do convite beta do IpêBook. Volte para a
        página inicial para acessar os 3 passos da Play Store.
      </p>
      <Link
        href="/"
        className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#1E4E27] px-6 py-3 text-sm font-semibold text-[#FCFAF5] transition-colors hover:bg-[#2B6334]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Voltar ao IpêBook Beta</span>
      </Link>
    </main>
  );
}
