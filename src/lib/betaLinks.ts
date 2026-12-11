const SUPPORT_EMAIL = "ipebook738@gmail.com";

export const BETA_LINKS = {
  siteUrl: "https://beta.ipebook.app",
  supportUrl: `mailto:${SUPPORT_EMAIL}?subject=Ajuda%20Beta%20Ip%C3%AABook`,
  feedbackUrl: `mailto:${SUPPORT_EMAIL}?subject=Feedback%20Beta%20Ip%C3%AABook`,
  groupUrl: "https://groups.google.com/g/ipebook-testadores?hl=pt-BR",
  testingOptInUrl: "https://play.google.com/apps/testing/com.ipebook.app?hl=pt-BR",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.ipebook.app&hl=pt-BR",
  webAppUrl: "https://ipebook.app",
  termsUrl: "https://ipebook.app/termos",
} as const;

export type DirectStep = {
  id: string;
  number: string;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  guideScreens: readonly number[];
};

export const DIRECT_STEPS: readonly DirectStep[] = [
  {
    id: "group",
    number: "01",
    title: "Entre no Grupo de Testadores",
    description:
      "Abra o Google Grupos, toque em “Participar do grupo” e confirme.",
    actionLabel: "Entrar no grupo de testadores",
    href: BETA_LINKS.groupUrl,
    guideScreens: [0, 1],
  },
  {
    id: "optin",
    number: "02",
    title: "Aceite o convite no Google Play",
    description:
      "Depois de entrar no grupo, abra o convite e toque em “Torne-se um testador”.",
    actionLabel: "Aceitar convite de teste",
    href: BETA_LINKS.testingOptInUrl,
    guideScreens: [2],
  },
  {
    id: "store",
    number: "03",
    title: "Baixe o IpêBook na Play Store",
    description:
      "Com o convite aceito, abra a página do IpêBook na Play Store e toque em “Instalar”.",
    actionLabel: "Abrir na Play Store",
    href: BETA_LINKS.playStoreUrl,
    guideScreens: [3],
  },
];

export type VisualGuideStep = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export const VISUAL_GUIDE_STEPS: readonly VisualGuideStep[] = [
  {
    number: "01",
    title: "Entre no grupo de testadores",
    description:
      "Abra o grupo oficial do IpêBook no Google Grupos e clique em “Participar do grupo” no topo ou no centro da página.",
    image: "/images/passo-1.png",
    alt: "Tela do Google Grupos mostrando o botão Participar do grupo do IpêBook",
  },
  {
    number: "02",
    title: "Confirme sua participação no grupo",
    description:
      "Na janela que abrir, clique no botão azul “Participar do grupo” no canto inferior direito para confirmar sua entrada.",
    image: "/images/passo-2.png",
    alt: "Janela de confirmação do Google Grupos com destaque no botão azul Participar do grupo",
  },
  {
    number: "03",
    title: "Torne-se um testador no Google Play",
    description:
      "Depois de entrar no grupo, abra a página de convite do Google Play e toque no botão azul “Torne-se um testador”.",
    image: "/images/passo-3.png",
    alt: "Página de aceite de teste fechado do Google Play com o botão Torne-se um testador",
  },
  {
    number: "04",
    title: "Baixe o aplicativo na Play Store",
    description:
      "Pronto! Na tela de confirmação (“Você é um testador”), toque no link azul “baixe-o no Google Play” para instalar o IpêBook no seu Android.",
    image: "/images/passo-4.png",
    alt: "Tela de confirmação Você é um testador com link para baixar na Google Play Store",
  },
];

export type PillarItem = {
  index: string;
  tag: string;
  title: string;
  description: string;
  tone: "foliage" | "leather" | "ipe";
};

export const PILLARS: readonly PillarItem[] = [
  {
    index: "A",
    tag: "Circulação sem taxas",
    title: "Troca, venda e doação",
    description:
      "Cadastre livros pelo código ISBN em segundos, defina o valor ou proponha trocas diretas sem intermediários.",
    tone: "foliage",
  },
  {
    index: "B",
    tag: "Confiança local",
    title: "Encontros em Piripiri",
    description:
      "Combine a entrega em locais públicos da cidade com confirmação presencial por QR Code entre leitores.",
    tone: "leather",
  },
  {
    index: "C",
    tag: "Beta Android",
    title: "Leitores fundadores",
    description:
      "Inaugure a estante comunitária de Piripiri e Batalha e ajude a lapidar as novidades antes do lançamento aberto.",
    tone: "ipe",
  },
];
