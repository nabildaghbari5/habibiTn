import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VetrinePrestataireComponent } from './components/vetrine-prestataire/vetrine-prestataire.component';
import { VitrineSidebarComponent } from './components/vitrine-sidebar/vitrine-sidebar.component';
import { VitrineContentComponent } from './components/vitrine-content/vitrine-content.component';
import { VitrineSliderComponent } from './components/vitrine-slider/vitrine-slider.component';
import { FormsModule } from '@angular/forms';
import { VetrineRoutingModule } from './vetrine-routing.module';
import { VetrineFaqComponent } from './components/vetrine-faq/vetrine-faq.component';
import { SharedModule } from 'src/app/shared/shared.module';



@NgModule({
  declarations: [
    VetrinePrestataireComponent,
    VitrineSidebarComponent,
    VitrineContentComponent,
    VitrineSliderComponent,
    VetrineFaqComponent,
  ],
  imports: [
    CommonModule,
    VetrineRoutingModule,
    FormsModule,
    SharedModule
  ]
})
export class VetrineModule { }
