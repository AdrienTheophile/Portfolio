export interface Projet {
  id: number;
  title: string;
  description: string;
  images: string[];
  skills: string[];
  difficulties: string;
}

export interface ProjetCard {
  id: number;
  nom: string;
  description: string;
  couleur: string;
}
