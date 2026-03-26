export interface JobOffer {
  id: number;
  titre: string;
  departement: string;
  adresse: string;
  description:string;
  type: string;
  date_limite: Date;
  status:string;
  created_at: string;
}