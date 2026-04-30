import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MonMariageComponent } from './pages/mon-mariage/mon-mariage.component';
import { ListeDesTachesComponent } from './pages/liste-des-taches/liste-des-taches.component';
import { BudgetComponent } from './pages/budget/budget.component';
import { FavorisComponent } from './pages/favoris/favoris.component';

const routes: Routes = [
  { path: '', redirectTo: 'mon-mariage', pathMatch: 'full' },
  { path: 'mon-mariage', component: MonMariageComponent },
  { path: 'liste-des-taches', component: ListeDesTachesComponent },
  { path: 'budget', component: BudgetComponent },
  { path: 'favoris', component: FavorisComponent },
  { path: '**', redirectTo: 'mon-mariage' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MariageRoutingModule { }  
