export type ModeAffichageCatalogue = 'liste' | 'photos';

export interface CartePrestataireCatalogue {
  id: string;
  nom: string;
  note: number;
  nombreAvis: number;
  adresse: string;
  description: string;
  prixDepart: number;
  promotionPourcent?: number;
  premium: boolean;
  favori: boolean;
  imageUrl: string;
}
