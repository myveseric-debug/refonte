
export interface Agence {
  created_at: string | number | Date;
  id: number;
  nom: string;
  adresse: string;
  email: string;
  telephone: string;
  boitePostale?: string;
  ville:string;
  region: string;
  type: 'agence' | 'gab' | 'cash-deposit';
  lat: number;
  lng: number;
  status:string;
}

export interface AgencyStat {
  label: string;
  value: string;
}



export const AGENCY_STATS: AgencyStat[] = [
  { label: "Régions", value: "10" },
  { label: "Agences", value: "58" },
  { label: "Points BANGE", value: "72" },
  { label: "GAB hors agence", value: "5" },
  { label: "Cash Deposit", value: "3" },
];