import { Smartphone, Zap, CreditCard, Send, type LucideIcon } from 'lucide-react';

export interface MobileFeature {
  title: string;
  desc: string;
  icon: LucideIcon;
}

export const MOBILE_FEATURES: MobileFeature[] = [
  {
    title: "Gestion de compte 24/7",
    desc: "Consultez votre solde et l'historique de vos opérations où que vous soyez.",
    icon: Smartphone
  },
  {
    title: "Virements & Transferts",
    desc: "Effectuez des virements instantanés vers des comptes BANGE ou par Mobile Money.",
    icon: Send
  },
  {
    title: "Recharges & Factures",
    desc: "Achetez du crédit de communication (MTN, Orange) et réglez vos factures Eneo/Camwater.",
    icon: Zap
  },
  {
    title: "Contrôle de Carte",
    desc: "Verrouillez/déverrouillez votre carte bancaire instantanément en cas de perte.",
    icon: CreditCard
  }
];