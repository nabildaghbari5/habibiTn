import { Component, Input } from '@angular/core';
import { ModeAffichageCatalogue } from '../../models/carte-prestataire-catalogue.model';

@Component({
  selector: 'app-contenu-catalogue',
  templateUrl: './contenu-catalogue.component.html',
  styleUrls: ['./contenu-catalogue.component.scss']
})
export class ContenuCatalogueComponent {
  @Input() titreCategorie = 'Coiffeur mariage';
  modeAffichage: ModeAffichageCatalogue = 'liste';

  onModeChange(mode: ModeAffichageCatalogue): void {
    this.modeAffichage = mode;
  }
}
