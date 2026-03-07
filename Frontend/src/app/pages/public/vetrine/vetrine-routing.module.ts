import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VetrinePrestataireComponent } from './components/vetrine-prestataire/vetrine-prestataire.component';

const routes: Routes = [
 
  {
    path: 'prestataire/:id',
    component: VetrinePrestataireComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VetrineRoutingModule { }
