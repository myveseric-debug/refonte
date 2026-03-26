import { 
  PiggyBank, GraduationCap, 
  Briefcase, Heart,  type LucideIcon 
} from 'lucide-react';

export interface Pack {
  name: string;
  content: string[];
}

export interface SubProduct {
  name: string;
  description: string;
  deposit: string;
  documents: string[];
}

export interface ProductDetail {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  stats: { label: string; value: string }[];
  packs?: Pack[];
  subProducts?: SubProduct[];
  documents?: string[]; // Utilisé si pas de subProducts
}

export const PARTICULAR_PRODUCTS: ProductDetail[] = [
  {
    id: "salaries",
    title: "Pour les Salariés",
    description: "BANGE BANK accompagne les travailleurs du secteur public et privé avec des packages complets et des facilités de crédit.",
    icon: Briefcase,
    packs: [
      { name: "Pack Basique", content: ["Compte Courant", "Compte d'Épargne", "Carte GIMAC Classic", "SMS Banking"] },
      { name: "Pack Sénior", content: ["Compte Courant", "Compte d'Épargne", "SMS Banking"] },
      { name: "Pack Maestro", content: ["Compte Courant", "Compte d'Épargne", "SMS Banking", "Carte GIMAC Platinum (Possibilité de découvert max: 1 000 000XAF)."] }
    ],
    stats: [{ label: "Dépôt initial", value: "50 000 FCFA (Non obligatoire)" }],
    documents: ["CNI ou Carte de séjour en cours de validité", "03 photos 4x4", "Bulletin de paie le plus récent", 
      "Facture d’eau, d’électricité ou plan de localisation", "Attestation d’immatriculation (NIU)","Dépôt initial à partir de 50.000F CFA (Non Obligatoire)"]
  },
  {
    id: "retraites",
    title: "Pour les Retraités",
    description: "Un accompagnement dédié pour simplifier la perception de votre pension et gérer vos économies en toute sécurité.",
    icon: Heart,
    packs: [{ name: "Pack Pensionnaire", content: ["Compte Courant", "Compte d'Épargne", "SMS Banking", "Carte GIMAC Classic"] }],
    stats: [{ label: "Dépôt initial", value: "Non Obligatoire" }],
    documents: ["CNI ou Carte de séjour en cours de validité", "03 photos 4x4", "Justificatif d'adhésion à la CNPS", 
      "Facture d’eau, d’électricité ou plan de localisation", "Attestation d’immatriculation (NIU)","Dépôt initial (Non Obligatoire)"]
  },
  {
    id: "etudiants",
    title: "Pour les Étudiants",
    description: "Des outils modernes, agiles et peu coûteux pour gérer ton budget étudiant en toute autonomie.",
    icon: GraduationCap,
    packs: [{ name: "Pack Jeunes", content: ["Compte Courant", "Web Banking", "Carte GIMAC"] }],
    stats: [{ label: "Dépôt initial", value: "Min 5 000 FCFA" }],
    documents: ["CNI ou Carte de séjour en cours de validité", "03 photos 4x4","plan de localisation", 
      "Attestation d’immatriculation (NIU)","Déclaration sur l’honneur pour les revenus","Dépôt initial à partir de 5000 FCFA "]  },
  {
    id: "epargnants",
    title: "Pour les Épargnants",
    description: "Préparez votre avenir ou celui de vos enfants avec nos solutions d'épargne performantes.",
    icon: PiggyBank,
    stats: [{ label: "Rémunération", value: "" }],
    subProducts: [
      {
        name: "Épargne Bange Classic",
        description: "Un placement sûr pour constituer une réserve d'argent disponible à tout moment.",
        deposit: "Dépôt initial : 25 000 FCFA",
        documents: ["CNI ou Carte de séjour en cours de validité", "03 photos 4x4", "Bulletin de paie ou justificatif d’activité le plus récent",
           "Facture d’eau, d’électricité ou plan de localisation"]
      },
      {
        name: "Épargne Bange Junior",
        description: "Assurez l'avenir financier de vos enfants dès leur plus jeune âge.",
        deposit: "Dépôt initial : 5 000 FCFA",
        documents: ["CNI ou Carte de séjour en cours de validité (les parents et les mineurs)", 
          "ID du parent", "03 photos 4x4 (les parents et les mineurs)", "Bulletin de paie ou justificatif d’activité le plus récent (les parents)"]
      }
    ]
  }
];