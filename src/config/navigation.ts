export const mainNavItems = [
  { label: "Accueil", href: "/" },
  {
    label: "Nos Services",
    href: "#",
    children: [
      { label: "Roqya-thérapie", href: "/roqya-therapie" },
      { label: "Thérapie cognitive (TCC)", href: "/therapie-cognitive" },
    ],
  },
  { label: "Maraudes", href: "/maraudes" },
  { label: "Le Livre", href: "/livre" },
  {
    label: "Découvrir",
    href: "#",
    children: [
      { label: "Vidéos", href: "/videos" },
      { label: "Questions fréquentes", href: "/faq" },
      { label: "À propos", href: "/a-propos" },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNavItems = {
  services: [
    { label: "Roqya-thérapie", href: "/roqya-therapie" },
    { label: "Thérapie cognitive (TCC)", href: "/therapie-cognitive" },
    { label: "Ashifa Maraudes", href: "/maraudes" },
  ],
  informations: [
    { label: "À propos", href: "/a-propos" },
    { label: "FAQ", href: "/faq" },
    { label: "Vidéos", href: "/videos" },
    { label: "Le Livre", href: "/livre" },
    { label: "Nous soutenir", href: "/soutenir" },
  ],
  legal: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Politique de confidentialité", href: "/politique-confidentialite" },
    { label: "CGV", href: "/cgv" },
  ],
} as const;
