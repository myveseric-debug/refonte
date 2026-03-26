export interface Member {
  id: number
  nom: string
  role: string
  image: string
  hierarchy: number  
  categorie: string    
  status:string
  created_at:string
}


export const COMMITTEES = [
  { title: "Comité d'Audit", desc: "Supervise la fiabilité des informations financières." },
  { title: "Comité des Risques", desc: "Analyse l'exposition aux risques et le contrôle interne." },
  { title: "Comité de Nomination", desc: "Gère la sélection des cadres et la rémunération." }
]