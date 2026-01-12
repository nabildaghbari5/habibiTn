import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterFuturMarieComponent } from './pages/register-futur-marie/register-futur-marie.component';
import { RegisterPrestataireComponent } from './pages/register-prestataire/register-prestataire.component';
import { LoginPrestataireComponent } from './pages/login-prestataire/login-prestataire.component';
import { LoginFutureMarieComponent } from './pages/login-future-marie/login-future-marie.component';

const routes: Routes = [
  {
    path:"login-prestataire",
    component:LoginPrestataireComponent
  },
  {
    path:"login-future-marie",
    component:LoginFutureMarieComponent
  },
  {
    path:"futur-marie",
    component:RegisterFuturMarieComponent
  }, 
  {
    path:"prestataire",
    component:RegisterPrestataireComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
