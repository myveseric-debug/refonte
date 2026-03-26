import { 
  Wallet, 
  Package, 
  CreditCard, 
  HandCoins, 
  ArrowLeftRight, 
  Building2 
} from 'lucide-react';

export const QUICK_SERVICES = [
  {
    id: 1,
    title: "Comptes bancaires",
    desc: "Ouvrez et gérez vos comptes courants ou d'épargne en toute simplicité.",
    icon: Wallet,
    bg: "bg-[var(--bange-gray-light)]",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-700",
    path: "/produits/particuliers"
  },
  {
    id: 2,
    title: "Packages",
    desc: "Bénéficiez d'un ensemble de services bancaires adaptés à votre profil.",
    icon: Package,
    bg: "bg-[var(--bange-green-secondaire-2)]",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-700",
    path: "/packages"
  },
  {
    id: 3,
    title: "Cartes bancaires",
    desc: "Une large gamme de cartes Visa et GIMAC pour vos retraits et paiements.",
    icon: CreditCard,
    bg: "bg-[var(--bange-gray-light)]",
    iconBg: "bg-red-100",
    iconColor: "text-red-700",
    path: "/produits/cartes"
  },
  {
    id: 4,
    title: "Prêts-Crédits",
    desc: "Des solutions de financement pour réaliser vos projets personnels et pros.",
    icon: HandCoins,
    bg: "bg-[var(--bange-green-secondaire-2)]",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-700",
    path: "/credits"
  },
  {
    id: 5,
    title: "Paiements et transferts",
    desc: "Effectuez vos transferts nationaux et internationaux en toute sécurité.",
    icon: ArrowLeftRight,
    bg: "bg-[var(--bange-gray-light)]",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-700",
    path: "/transferts"
  },
  {
    id: 6,
    title: "Services bancaires",
    desc: "Découvrez nos services de banque à distance et coffres-forts.",
    icon: Building2,
    bg: "bg-[var(--bange-green-secondaire-2)]",
    iconBg: "bg-slate-200",
    iconColor: "text-slate-700",
    path: "/web-banking"
  }
];