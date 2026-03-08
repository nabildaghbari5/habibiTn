import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeRoutingModule } from './home-routing.module';
import { MainComponent } from './components/main/main.component';
import { HeroComponent } from './components/hero/hero.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { PlanificationComponent } from './components/planification/planification.component';
import { IdeasTipsComponent } from './components/ideas-tips/ideas-tips.component';
import { PrincessCornerComponent } from './components/princess-corner/princess-corner.component';
import { HoneymoonPlannerComponent } from './components/honeymoon-planner/honeymoon-planner.component';


@NgModule({
  declarations: [
    MainComponent,
    HeroComponent,
    PlanificationComponent,
   
    IdeasTipsComponent,
    PrincessCornerComponent,
    HoneymoonPlannerComponent,
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    SharedModule
  ]
})
export class HomeModule { }
