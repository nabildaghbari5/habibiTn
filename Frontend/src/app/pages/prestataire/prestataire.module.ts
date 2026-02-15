import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PrestataireRoutingModule } from './prestataire-routing.module';
import { DashboardComponent } from './components/Accueil/dashboard/dashboard.component';
import { StatisticsCardComponent } from './components/Accueil/statistics-card/statistics-card.component';
import { ImpressionsGraphComponent } from './components/Accueil/impressions-graph/impressions-graph.component';
import { ShowcaseComponent } from './components/Vitrine/showcase/showcase.component';
import { InformationsEntrepriseComponent } from './components/Vitrine/informations-entreprise/informations-entreprise.component';
import { QuestionsFrequentesComponent } from './components/Vitrine/questions-frequentes/questions-frequentes.component';
import { LocalisationComponent } from './components/Vitrine/localisation/localisation.component';
import { PhotosVideosComponent } from './components/Vitrine/photos-videos/photos-videos.component';
import { ReseauxSociauxComponent } from './components/Vitrine/reseaux-sociaux/reseaux-sociaux.component';
import { PromotionsComponent } from './components/Vitrine/promotions/promotions.component';


@NgModule({
  declarations: [
    DashboardComponent,
    StatisticsCardComponent,
    ImpressionsGraphComponent,
    ShowcaseComponent,
    InformationsEntrepriseComponent,
    QuestionsFrequentesComponent,
    LocalisationComponent,
    PhotosVideosComponent,
    ReseauxSociauxComponent,
    PromotionsComponent
  ],
  imports: [
    CommonModule,
    FormsModule, 
    ReactiveFormsModule,
    PrestataireRoutingModule
  ]
})
export class PrestataireModule { }
