import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PublicRoutingModule } from './public-routing.module';
import { MainComponent } from './components/main/main.component';
import { HeroComponent } from './components/hero/hero.component';
import { ServicesComponent } from './components/services/services.component';
import { FormsModule } from '@angular/forms';
import { VertineComponent } from './components/vertine/vertine.component';


@NgModule({
  declarations: [
    MainComponent,
    HeroComponent,
    ServicesComponent,
    VertineComponent
  ],
  imports: [
    CommonModule,
    PublicRoutingModule,
    FormsModule
  ]
})
export class PublicModule { }
