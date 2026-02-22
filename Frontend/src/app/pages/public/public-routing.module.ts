import { VetrineModule } from './vetrine/vetrine.module';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './components/main/main.component';

const routes: Routes = [
 {
    path:'',
    component:MainComponent
  },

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
