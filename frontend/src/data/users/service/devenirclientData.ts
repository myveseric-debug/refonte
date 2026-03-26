import { User, ClipboardCheck, MapPin} from 'lucide-react';

export const STEPS = [
  {
    id: 1,
    title: "Choisissez votre compte",
    desc: "Identifiez l'offre qui correspond à vos besoins (Courant, Épargne, Business).",
    icon: User
  },
  {
    id: 2,
    title: "Préparez vos documents",
    desc: "Réunissez les pièces justificatives nécessaires pour la constitution de votre dossier.",
    icon: ClipboardCheck
  },
  {
    id: 3,
    title: "Rendez-vous en agence",
    desc: "Finalisez l'ouverture avec l'un de nos conseillers dans l'agence la plus proche.",
    icon: MapPin
  }
];

export const REQUIRED_DOCS = {
  particular: [
    "Photocopie de la CNI ou du Passeport valide",
    "02 Photos d'identité 4x4",
    "Plan de localisation certifié",
    "Justificatif de domicile (Facture Eneo/Camwater)",
    "Justificatif de revenus (Bulletin de paie pour les salariés)"
  ],
  business: [
    "Statuts de la société",
    "Registre du Commerce (RCCM)",
    "Carte de contribuable & NIU",
    "PV de nomination des dirigeants",
    "Pièces d'identité des signataires",
    "Plan de localisation du siège"
  ]
};