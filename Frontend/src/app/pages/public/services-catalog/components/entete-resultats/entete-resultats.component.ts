import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ModeAffichageCatalogue } from '../../models/carte-prestataire-catalogue.model';

@Component({
  selector: 'app-entete-resultats',
  templateUrl: './entete-resultats.component.html',
  styleUrls: ['./entete-resultats.component.scss']
})
export class EnteteResultatsComponent {
  @Input() titreCategorie = 'Coiffeur mariage';
  @Input() modeAffichage: ModeAffichageCatalogue = 'liste';
  @Output() modeAffichageChange = new EventEmitter<ModeAffichageCatalogue>();

  selectionnerMode(mode: ModeAffichageCatalogue): void {
    if (this.modeAffichage !== mode) {
      this.modeAffichageChange.emit(mode);
    }
  }
}
