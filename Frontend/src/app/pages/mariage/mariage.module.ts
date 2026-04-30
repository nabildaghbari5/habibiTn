import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MariageRoutingModule } from './mariage-routing.module';
import { EspaceMariageComponent } from './pages/espace-mariage/espace-mariage.component';
import { ListeDesTachesComponent } from './pages/liste-des-taches/liste-des-taches.component';
import { BudgetComponent } from './pages/budget/budget.component';
import { FavorisComponent } from './pages/favoris/favoris.component';
import { EnTeteBienvenueComponent } from './sections/mon-mariage/en-tete-bienvenue/en-tete-bienvenue.component';
import { CompteurJoursComponent } from './sections/mon-mariage/compteur-jours/compteur-jours.component';
import { RecommandationsPrestatairesComponent } from './sections/mon-mariage/recommandations-prestataires/recommandations-prestataires.component';
import { CarrouselPrestatairesComponent } from './sections/mon-mariage/recommandations-prestataires/carrousel-prestataires/carrousel-prestataires.component';
import { CartePrestataireRecommandeComponent } from './sections/mon-mariage/recommandations-prestataires/carte-prestataire-recommande/carte-prestataire-recommande.component';
import { TachesAVenirComponent } from './sections/mon-mariage/taches-a-venir/taches-a-venir.component';
import { ListeTachesAVenirComponent } from './sections/mon-mariage/taches-a-venir/liste-taches-a-venir/liste-taches-a-venir.component';
import { LigneTacheAVenirComponent } from './sections/mon-mariage/taches-a-venir/ligne-tache-a-venir/ligne-tache-a-venir.component';
import { ResumeBudgetComponent } from './sections/mon-mariage/resume-budget/resume-budget.component';
import { ProgressionTachesComponent } from './sections/liste-des-taches/progression-taches/progression-taches.component';
import { FiltresTachesComponent } from './sections/liste-des-taches/filtres-taches/filtres-taches.component';
import { ListeTachesParDateComponent } from './sections/liste-des-taches/liste-taches-par-date/liste-taches-par-date.component';
import { LigneTacheComponent } from './sections/liste-des-taches/ligne-tache/ligne-tache.component';
import { ResumeCoutsComponent } from './sections/budget/resume-couts/resume-couts.component';
import { GrillePostesBudgetComponent } from './sections/budget/grille-postes-budget/grille-postes-budget.component';
import { CartePosteBudgetComponent } from './sections/budget/carte-poste-budget/carte-poste-budget.component';
import { CompteurFavorisComponent } from './sections/favoris/compteur-favoris/compteur-favoris.component';
import { GrilleCategoriesFavorisComponent } from './sections/favoris/grille-categories-favoris/grille-categories-favoris.component';
import { CarteCategorieFavoriComponent } from './sections/favoris/carte-categorie-favori/carte-categorie-favori.component';
import { ChampRechercheComponent } from './ui/champ-recherche/champ-recherche.component';
import { EtatVideComponent } from './ui/etat-vide/etat-vide.component';
import { SqueletteChargementComponent } from './ui/squelette-chargement/squelette-chargement.component';


@NgModule({
  declarations: [
    EspaceMariageComponent,
    ListeDesTachesComponent,
    BudgetComponent,
    FavorisComponent,
    EnTeteBienvenueComponent,
    CompteurJoursComponent,
    RecommandationsPrestatairesComponent,
    CarrouselPrestatairesComponent,
    CartePrestataireRecommandeComponent,
    TachesAVenirComponent,
    ListeTachesAVenirComponent,
    LigneTacheAVenirComponent,
    ResumeBudgetComponent,
    ProgressionTachesComponent,
    FiltresTachesComponent,
    ListeTachesParDateComponent,
    LigneTacheComponent,
    ResumeCoutsComponent,
    GrillePostesBudgetComponent,
    CartePosteBudgetComponent,
    CompteurFavorisComponent,
    GrilleCategoriesFavorisComponent,
    CarteCategorieFavoriComponent,
    ChampRechercheComponent,
    EtatVideComponent,
    SqueletteChargementComponent,
  ],
  imports: [
    CommonModule,
    MariageRoutingModule
  ]
})
export class MariageModule { }
