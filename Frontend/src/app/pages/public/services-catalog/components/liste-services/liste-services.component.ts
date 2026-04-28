import { Component, Input } from '@angular/core';
import { PRESTATAIRES_CATALOGUE_MOCK } from '../../data/prestataires-catalogue.mock';
import { CartePrestataireCatalogue, ModeAffichageCatalogue } from '../../models/carte-prestataire-catalogue.model';

@Component({
  selector: 'app-liste-services',
  templateUrl: './liste-services.component.html',
  styleUrls: ['./liste-services.component.scss']
})
export class ListeServicesComponent {
  @Input() modeAffichage: ModeAffichageCatalogue = 'liste';

  prestataires: CartePrestataireCatalogue[] = PRESTATAIRES_CATALOGUE_MOCK;
}
