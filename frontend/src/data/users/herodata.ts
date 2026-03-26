export interface HeroSlide {
  updated_at: string;
  id: number;
  type: 'CAROUSEL' | 'STATIC'; 
  page: string;                
  soustitre: string;
  titre: string;
  description: string;
  image: string;              
  ordre: number;               
  status: "Actif" | "Inactif";
}

