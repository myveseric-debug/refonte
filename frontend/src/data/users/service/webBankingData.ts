import { Monitor,  ShieldCheck,  ArrowRightLeft, FileText } from 'lucide-react';

export const WEB_BANKING_FEATURES = [
  {
    title: "Consultation en temps réel",
    desc: "Suivez le solde de vos comptes et l'historique de vos transactions instantanément.",
    icon: Monitor
  },
  {
    title: "Virements Internes & Externes",
    desc: "Effectuez vos transferts d'argent vers des comptes BANGE ou d'autres banques en toute simplicité.",
    icon: ArrowRightLeft
  },
  {
    title: "Édition de RIB & Relevés",
    desc: "Téléchargez vos relevés de compte et vos RIB au format PDF sans vous déplacer en agence.",
    icon: FileText
  },
  {
    title: "Sécurité Renforcée",
    desc: "Vos opérations sont protégées par un système d'authentification forte et cryptage SSL.",
    icon: ShieldCheck
  }
];

export const SUBSCRIPTION_STEPS = [
  { step: "01", title: "Être client BANGE", desc: "Posséder un compte courant ou d'épargne dans nos livres." },
  { step: "02", title: "Demande d'accès", desc: "Remplir le formulaire d'adhésion en agence." },
  { step: "03", title: "Activation", desc: "Recevez vos identifiants par SMS/Email sécurisé." }
];