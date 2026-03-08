export interface Projet {
  id: number;
  title: string;
  description: string;
  shortDescription?: string;
  images: string[];
  skills: string[];
  difficulties: string;
  competences: number[];
  technologies?: string[];
}

export interface ProjetCard {
  id: number;
  nom: string;
  description: string;
  couleur: string;
}
