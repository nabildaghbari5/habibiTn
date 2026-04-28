import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectedPrestatairesComponent } from './components/selected-prestataires/selected-prestataires.component';


@NgModule({
  imports: [
    CommonModule,
  ],
  declarations: [
    SelectedPrestatairesComponent
  ],
  exports: [
    SelectedPrestatairesComponent
  ]

})
export class SharedModule { }
