import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectedPrestatairesComponent } from './components/selected-prestataires/selected-prestataires.component';
import { ServicesComponent } from './components/services/services.component';


@NgModule({
  imports: [
    CommonModule,
  ],
  declarations: [
    SelectedPrestatairesComponent,
    ServicesComponent,

  ],
  exports: [
    SelectedPrestatairesComponent,
    ServicesComponent,

  ]

})
export class SharedModule { }
