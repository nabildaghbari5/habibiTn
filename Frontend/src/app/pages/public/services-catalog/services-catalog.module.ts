import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ServicesCatalogRoutingModule } from './services-catalog-routing.module';
import { CatalogueServicesComponent } from './components/catalogue-services/catalogue-services.component';
import { HeroRechercheComponent } from './components/hero-recherche/hero-recherche.component';
import { FilArianeComponent } from './components/fil-ariane/fil-ariane.component';
import { ContenuCatalogueComponent } from './components/contenu-catalogue/contenu-catalogue.component';
import { FiltresSidebarComponent } from './components/filtres-sidebar/filtres-sidebar.component';
import { EnteteResultatsComponent } from './components/entete-resultats/entete-resultats.component';
import { ListeServicesComponent } from './components/liste-services/liste-services.component';
import { CarteServiceComponent } from './components/carte-service/carte-service.component';
import { PaginationCatalogueComponent } from './components/pagination-catalogue/pagination-catalogue.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { VoitureMariageComponent } from './components/voiture-mariage/voiture-mariage.component';

@NgModule({
  declarations: [
    CatalogueServicesComponent,
    HeroRechercheComponent,
    FilArianeComponent,
    ContenuCatalogueComponent,
    FiltresSidebarComponent,
    EnteteResultatsComponent,
    ListeServicesComponent,
    CarteServiceComponent,
    PaginationCatalogueComponent,
    VoitureMariageComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ServicesCatalogRoutingModule,
    SharedModule
  ]
})
export class ServicesCatalogModule { }
