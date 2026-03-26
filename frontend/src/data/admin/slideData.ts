export interface HeroSlide {
  id: number;
  page: string; // 'Home', 'About', 'Services', etc.
  titre: string;
  soustitre: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  status: "Actif" | "Inactif";
  order: number;
}

export const ADMIN_SLIDES: HeroSlide[] = [
  {
    id: 1,
    page: "Home",
    titre: "Votre banque vous suit partout",
    soustitre: "BANQUE DIGITALE",
    description: "Gérez vos comptes et suivez vos dépenses en temps réel.",
    image: "/images/hero-digital.jpg",
    ctaText: "Accéder au Web Banking",
    ctaLink: "/login-particulier",
    status: "Actif",
    order: 1
  }
];