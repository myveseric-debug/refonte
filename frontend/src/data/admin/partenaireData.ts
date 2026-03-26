
export interface PartnerCategory {
  id: number;
  intitule: string;
  status: "Actif" | "Inactif";
}


export const PARTNER_CATEGORIES: PartnerCategory[] = [
  { id: 1, intitule: "Transfert d'argent Rapide",  status: "Actif" },
  { id: 2, intitule: "Transfert internationnaux",  status: "Actif" },
  { id:3, intitule: "Paiement",  status: "Actif" },

];

