import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { BETA_LINKS } from "@/lib/betaLinks";
import "./globals.css";

const editorial = Fraunces({
  subsets: ["latin"],
  variable: "--font-editorial",
  weight: ["600", "700", "800"],
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BETA_LINKS.siteUrl),
  title: "IpêBook Beta — Teste Fechado Android · Piripiri, PI",
  description:
    "Entre no teste fechado do IpêBook na Google Play Store em 3 passos diretos: grupo de testadores, aceite do convite e download no Android.",
  openGraph: {
    title: "IpêBook Beta — Teste o app antes de todo mundo",
    description:
      "Plataforma comunitária de troca, venda e doação de livros em Piripiri, PI. Acesse o beta fechado Android em 3 passos.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/images/og-beta.jpg",
        width: 1200,
        height: 630,
        alt: "IpêBook Beta Android — Piripiri, Piauí",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IpêBook Beta — Teste o app antes de todo mundo",
    description:
      "Entre no teste fechado do IpêBook na Google Play Store em 3 passos diretos.",
    images: ["/images/og-beta.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${editorial.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#F5B718] selection:text-[#1D1406]">
        {children}
      </body>
    </html>
  );
}
