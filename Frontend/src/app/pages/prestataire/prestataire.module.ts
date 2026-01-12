import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrestataireRoutingModule } from './prestataire-routing.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { StatisticsCardComponent } from './components/statistics-card/statistics-card.component';
import { ImpressionsGraphComponent } from './components/impressions-graph/impressions-graph.component';
import { ShowcaseComponent } from './components/showcase/showcase.component';


@NgModule({
  declarations: [
    DashboardComponent,
    StatisticsCardComponent,
    ImpressionsGraphComponent,
    ShowcaseComponent
  ],
  imports: [
    CommonModule,
    PrestataireRoutingModule
  ]
})
export class PrestataireModule { }
