export interface CategoriePartenaire {
  id: number;
  intitule: string; 
  status:string;
}

export interface PartenaireService {
  id: number ;
  nom: string;
  description?: string;
  logo?: string;          // Chemin vers l'image (pour les logos)
  icone_nom?: string;     // Nom de l'icône Lucide (pour les services sans logo)
  categorie_id: number; 
  type_affichage: 'LOGO_UNIQUEMENT' | 'COMPLET';
  introduction?: string;
  liste_details?: { libelle: string; valeur: string }[]; // Stocké en JSON
  texte_pied_page?: string;
  couleur?: string;
  status: 'actif' | 'inactif';
  categorie:CategoriePartenaire;
  created_at:string
}