import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-recherche',
  templateUrl: './hero-recherche.component.html',
  styleUrls: ['./hero-recherche.component.scss']
})
export class HeroRechercheComponent {
  categorieOuPrestataire = '';
  lieu = '';

  onSubmit(event: Event): void {
    event.preventDefault();
  }
}
