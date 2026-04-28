import { CartePrestataireCatalogue } from '../models/carte-prestataire-catalogue.model';

const desc =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.';

const img =
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80';

export const PRESTATAIRES_CATALOGUE_MOCK: CartePrestataireCatalogue[] = [
  {
    id: '1',
    nom: 'Golden Coiffeur',
    note: 3.9,
    nombreAvis: 18,
    adresse: 'Ariana, Manzah 6',
    description: desc,
    prixDepart: 150,
    promotionPourcent: 5,
    premium: true,
    favori: false,
    imageUrl: img
  },
  {
    id: '2',
    nom: 'Amira Coiffeur',
    note: 3.9,
    nombreAvis: 18,
    adresse: 'Ariana, Manzah 6',
    description: desc,
    prixDepart: 150,
    promotionPourcent: 5,
    premium: true,
    favori: false,
    imageUrl: img
  },
  {
    id: '3',
    nom: 'Salon Élégance',
    note: 3.9,
    nombreAvis: 18,
    adresse: 'Ariana, Manzah 6',
    description: desc,
    prixDepart: 150,
    promotionPourcent: 5,
    premium: true,
    favori: false,
    imageUrl: img
  },
  {
    id: '4',
    nom: 'Studio Hair & Beauty',
    note: 3.9,
    nombreAvis: 18,
    adresse: 'Ariana, Manzah 6',
    description: desc,
    prixDepart: 150,
    promotionPourcent: 5,
    premium: true,
    favori: false,
    imageUrl: img
  }
];
