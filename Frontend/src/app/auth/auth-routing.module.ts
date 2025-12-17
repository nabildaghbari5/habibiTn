import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterFuturMarieComponent } from './pages/register-futur-marie/register-futur-marie.component';
import { RegisterPrestataireComponent } from './pages/register-prestataire/register-prestataire.component';

const routes: Routes = [
  {
    path: 'futur-marie',
    component: RegisterFuturMarieComponent
  },
   {
    path: 'prestataire',
    component: RegisterPrestataireComponent
  }

];
   
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule] 
})
export class AuthRoutingModule { }
