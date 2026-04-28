import { Component } from '@angular/core';

export interface CategorieMariageGroup {
  title: string;
  subcategories: string[];
}

@Component({
  selector: 'app-categorie-mariage',
  templateUrl: './categorie-mariage.component.html',
  styleUrls: ['./categorie-mariage.component.scss']
})
export class CategorieMariageComponent {
  readonly categories: CategorieMariageGroup[] = [
    {
      title: 'Lieux de mariage',
      subcategories: ['Salle des fetes', 'Outdoor', 'Municipalités', 'Hotels'],
    },
    {
      title: 'Prestataires',
      subcategories: [
        'Photographes',
        'Musiques',
        'Voitures',
        'Traiteurs',
        'Fleurs & Déco',
        'Invitations',
        'Wedding Cake',
        'Notaire',
        'Sucré',
        'Salé',
        'Jus',
      ],
    },
    {
      title: 'Mariée',
      subcategories: [
        'Robes',
        'Bijoux',
        'Lingerie',
        'Soins & Esthétique',
        'Coiffure & Maquillage',
      ],
    },
    {
      title: 'Marié',
      subcategories: ['Costume', 'Coiffure', 'Soins & Esthétique'],
    },
    {
      title: 'Preparatifs',
      subcategories: ['Lune de miel', 'Zhez', 'Meubles', 'Maison'],
    },
  ];
}
