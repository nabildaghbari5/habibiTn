import { Component, Input } from '@angular/core';
import {
  CartePrestataireCatalogue,
  ModeAffichageCatalogue
} from '../../models/carte-prestataire-catalogue.model';

@Component({
  selector: 'app-carte-service',
  templateUrl: './carte-service.component.html',
  styleUrls: ['./carte-service.component.scss']
})
export class CarteServiceComponent {
  @Input({ required: true }) prestataire!: CartePrestataireCatalogue;
  @Input() modeAffichage: ModeAffichageCatalogue = 'liste';

  basculerFavori(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.prestataire.favori = !this.prestataire.favori;
  }

  etoilesPlein(note: number): boolean[] {
    const n = Math.min(5, Math.max(0, Math.round(note)));
    return Array.from({ length: 5 }, (_, i) => i < n);
  }
}
