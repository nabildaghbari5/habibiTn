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
  },
  {
    path: 'services-catalog',
    loadChildren: () =>
      import('./services-catalog/services-catalog.module').then(m => m.ServicesCatalogModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }
