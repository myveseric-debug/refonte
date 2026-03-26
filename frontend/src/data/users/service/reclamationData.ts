import { ShieldCheck, MessageSquare, Scale } from 'lucide-react';

export const RECLAMATION_STEPS = [
  {
    id: "depot",
    title: "Dépôt d'une réclamation",
    subtitle: "Chaque réclamation fait l’objet d’un enregistrement, d’une analyse et d’un traitement diligent par les services compétents, dans le respect des procédures internes en vigueur.",
    icon: MessageSquare,
    content: [
      {
        subtitle: "En ligne :",
        items: [
          "Via le portail de réclamations sur notre site internet ",
          "Via nos réseaux sociaux (Facebook, Messenger, LinkedIn)",
          "Via notre Centre de Relation Client (CRC) au (+237) 233 42 12 12",
          "Par email : contact@bangecmr.com"
        ]
      },
      {
        subtitle: "Physiquement en agence :",
        items: [
          "Courrier déposé contre décharge",
          "Remplissage du bordereau disponible à l'accueil",
          "Échange oral avec un membre du personnel",
          "Boîte à suggestions (anonymat garanti)"
        ]
      }
    ]
  },
  {
    id: "traitement",
    title: "Traitement et suivi",
    subtitle: "La Banque s’engage à apporter une réponse motivée à toute réclamation reçue, dans un esprit d’écoute, d’équité et d’amélioration continue de la qualité de service.",

    icon: ShieldCheck,
    text: "Nous nous sommes dotés d'un dispositif interne formalisé reposant sur des procédures transparentes, des délais maîtrisés et une communication régulière.",
    items: ["Procédures transparentes", "Délais de traitement maîtrisés", "Communication régulière avec le client"]
  },
  {
    id: "recours",
    title: "Médiation financière",
    icon: Scale,
    text: "Lorsque le client n’est pas satisfait de la réponse apportée par la Banque ou de la solution proposée, il peut, avant toute saisine des juridictions compétentes, recourir gratuitement à la médiation financière."
  },
   {
    id: "engagement",
    title: "Engagement de la Banque",
    subtitle: "BANGE BANK CAMEROUN – La Banque de Tous !",

    icon: ShieldCheck,
    text: "À travers ce dispositif, BANGE BANK CAMEROUN réaffirme son engagement à :",
    items: ["promouvoir la transparence dans la relation bancaire ", "protéger les droits de sa clientèle", "renforcer la confiance et la qualité de l’expérience client"]
  },
];