import { Component } from '@angular/core';

interface OptionFiltre {
  id: string;
  libelle: string;
  coche: boolean;
}

@Component({
  selector: 'app-filtres-sidebar',
  templateUrl: './filtres-sidebar.component.html',
  styleUrls: ['./filtres-sidebar.component.scss']
})
export class FiltresSidebarComponent {
  promotion = false;
  recommandes = true;

  tranchesPrix: OptionFiltre[] = [
    { id: 'p1', libelle: 'Moins de 100dt', coche: true },
    { id: 'p2', libelle: '100dt - 200dt', coche: false },
    { id: 'p3', libelle: '200dt - 300dt', coche: false },
    { id: 'p4', libelle: 'Plus de 300dt', coche: false }
  ];

  typesService: OptionFiltre[] = [
    { id: 't1', libelle: 'Pedicure', coche: true },
    { id: 't2', libelle: 'Manicure', coche: false },
    { id: 't3', libelle: 'Soins de visage', coche: false },
    { id: 't4', libelle: 'Broshing', coche: false }
  ];
}
