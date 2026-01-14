import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/Accueil/dashboard/dashboard.component';
import { ShowcaseComponent } from './components/Vitrine/showcase/showcase.component';
import { InformationsEntrepriseComponent } from './components/Vitrine/informations-entreprise/informations-entreprise.component';
import { QuestionsFrequentesComponent } from './components/Vitrine/questions-frequentes/questions-frequentes.component';
import { LocalisationComponent } from './components/Vitrine/localisation/localisation.component';
import { PhotosVideosComponent } from './components/Vitrine/photos-videos/photos-videos.component';
import { ReseauxSociauxComponent } from './components/Vitrine/reseaux-sociaux/reseaux-sociaux.component';
import { PromotionsComponent } from './components/Vitrine/promotions/promotions.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'showcase',
    component: ShowcaseComponent,
    children: [
      {
        path: '',
        redirectTo: 'informations-entreprise',
        pathMatch: 'full'
      },
      {
        path: 'informations-entreprise',
        component: InformationsEntrepriseComponent
      },
      {
        path: 'questions-frequentes',
        component: QuestionsFrequentesComponent
      },
      {
        path: 'localisation',
        component: LocalisationComponent
      },
      {
        path: 'photos-videos',
        component: PhotosVideosComponent
      },
      {
        path: 'reseaux-sociaux',
        component: ReseauxSociauxComponent
      },
      {
        path: 'promotions',
        component: PromotionsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrestataireRoutingModule { }
