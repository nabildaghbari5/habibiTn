import { Component } from '@angular/core';

export interface CityWeddingCard {
  label: string;
  imageSrc: string;
  imageAlt: string;
}

@Component({
  selector: 'app-mariage-par-ville',
  templateUrl: './mariage-par-ville.component.html',
  styleUrls: ['./mariage-par-ville.component.scss']
})
export class MariageParVilleComponent {
  readonly cities: CityWeddingCard[] = [
    {
      label: 'Mariage grand tunis',
      imageSrc: 'assets/images/mariage-ville/tunis.jpg',
      imageAlt: 'Grand Tunis — paysage urbain',
    },
    {
      label: 'Mariage Cap Bon',
      imageSrc: 'assets/images/mariage-ville/cap-bon.jpg',
      imageAlt: 'Cap Bon — paysage',
    },
    {
      label: 'Mariage Sfax',
      imageSrc: 'assets/images/mariage-ville/sfax.jpg',
      imageAlt: 'Sfax — patrimoine et médina',
    },
    {
      label: 'Mariage Sahel',
      imageSrc: 'assets/images/mariage-ville/sahel.jpg',
      imageAlt: 'Sahel — architecture et littoral',
    },
  ];
}
