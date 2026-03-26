import { 
  Building2, 
  Landmark, 
  Briefcase, 
  Scale, 
  type LucideIcon 
} from 'lucide-react';

export interface BusinessProduct {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  stats: { label: string; value: string }[];
  documents: string[];
}

export const BUSINESS_PRODUCTS: BusinessProduct[] = [
  {
    id: "sarl",
    title: "Sociétés à Responsabilité Limitée",
    description: "Un compte courant robuste pour les SARL, offrant une gestion fluide des opérations et des frais mensuels fixes pour une meilleure prévisibilité de votre trésorerie.",
    icon: Building2,
    stats: [
      { label: "Dépôt initial", value: "250 000 FCFA" },
    ],
    documents: [
      "Demande d’ouverture de compte sur papier en-tête de l’entreprise",
      "Pièces d’identités valides du signataire dûment désigné",
      "2 photos format 4x4 de chaque signataire",
      "PV des associés nommant les gérants et leurs pouvoir(s)",
      "Registre de commerce et du crédit mobilier (RCCM)",
      "Carte de contribuable;",
      "Attestation de non redevance valide",
      "3 derniers bilans (éventuellement)",
      "Attestation de localisation",
      "Numéro d’Identifiant Unique (NIU)",
      "Statuts",
      "Dépôt Initial de 250.000 F CFA"
    ]
  },

  
  {
    id: "sa-gie",
    title: "Sociétés Anonymes et GIE",
    description: "Des services haut de gamme pour les SA et GIE nécessitant une ingénierie financière pointue et une conformité aux standards internationaux.",
    icon: Landmark,
    stats: [
      { label: "Dépôt initial", value: "1 000 000 FCFA" },
    ],
    documents: [
      "Demande d’ouverture de compte sur papier en-tête de l’entreprise",
      "Statuts notariés et PV de l’assemblée générale constitutive",
      "PV du conseil d’administration de nomination du PCA et du DG et leurs attributs",
      "2 photos format 4x4 de chaque signataire",
      "Registre de commerce et du crédit mobilier (RCCM)",
      "Carte de contribuable;",
      "Attestation de non redevance valide",
      "3 derniers bilans (éventuellement)",
      "Extraits Journal d’annonce légale",
      "Attestation de localisation délivrée par les impôts",
      "Numéro d’Identifiant Unique (NIU)",
      "Dépôt Initial à partir de 1.000.000F CFA"
    ]
  },


  {
    id: "emf",
    title: "EMF et Auxiliaires Financiers",
    description: "Une offre spécifique pour les Établissements de Microfinance et auxiliaires, garantissant une sécurité maximale et le respect des procédures anti-blanchiment.",
    icon: Scale,
    stats: [
      { label: "Dépôt initial", value: "1 000 000 FCFA" },
      { label: "Agrément ", value: "Requis" }
    ],
    documents: [
      "Demande d’ouverture de compte sur papier en-tête de l’entreprise",
      "Pièces d’identités valides du signataire dûment désigné",
      "2 photos format 4x4 de chaque signataire",
      "PV du conseil d’administration et l’Assemblée Générale consecutive",
      "Registre de commerce et du crédit mobilier (RCCM)",
      "Autres pouvoirs",
      "Politique et procédures de lutte anti-blanchiment approuvées par le conseil d’Administration",
      "Agrément des dirigeants de l’EMF",
      "Copie carte contribuable",
      "Attestation de localisation délivrée par le service des impôts",
      "Copie des pièces d’identité des signataires et/ou mandataires",
      "Extrait journal d’annonce légale (éventuellement)",
      "Numéro d’Identifiant Unique (NIU)",
      "Statuts",
      "Dépôt Initial de 1.000.000 FCFA"
    ]
  },

  {
    id: "etablissements",
    title: "Établissements et Assimilés",
    description: "Une solution agile pour les établissements, simplifiant l'ouverture et la gestion au quotidien pour les entrepreneurs.",
    icon: Briefcase,
    stats: [
      { label: "Dépôt initial", value: "250 000 FCFA" },
      { label: "Accessibilité", value: "Immédiate" }
    ],
    documents: [
      "Autorisation Ministérielle",
      "Demande d’ouverture de compte sur papier en-tête de l’entreprise",
      "Pièces d’identités valides du ou des signataire(s) dûment désigné(s)",
      "02 photos format 4x4 de chaque signataire",
      "Attestation d'immatriculation",
      "PV des associés nommant le(s) gérant(s) et ses/leurs pouvoir(s)",
      "Registre du commerce et du crédit mobilier (RCCM)",
      "Carte de contribuable",
      "Attestation de non redevance valide",
      "Attestation de localisation légalisée",
      "Dépôt Initial de 250.000 F CFA"
    ]
  }
];