
export interface Carte{
  id:number;
  nom:string;
  type_carte:"VISA" | "GIMAC";
  description:string;
  image:string;
  liste_details:{ libelle: string; valeur: string }[];
  privileges:{ libelle: string }[];
  status:string;
  created_at:string;
}
