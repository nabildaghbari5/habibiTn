import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterFuturMarieComponent } from './components/register-futur-marie/register-futur-marie.component';
import { RegisterPrestataireComponent } from './components/register-prestataire/register-prestataire.component';

const routes: Routes = [
  {
    path: 'inscription/futur-marie',
    component: RegisterFuturMarieComponent
  },
  {
    path: 'inscription/prestataire', 
    component: RegisterPrestataireComponent 
  }
];

@NgModule({
  imports: [ 
     RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'top', // 👈 ceci fait remonter la page en haut
      anchorScrolling: 'enabled'        // (optionnel) si tu utilises des ancres #id  
    }) 
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
