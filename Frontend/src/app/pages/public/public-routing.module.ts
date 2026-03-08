import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
{
    path: '',
    loadChildren: () =>
      import('./home/home.module').then(m => m.HomeModule)
  }
,
  {
    path: 'vetrine',
    loadChildren: () =>
      import('./vetrine/vetrine.module').then(m => m.VetrineModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }
