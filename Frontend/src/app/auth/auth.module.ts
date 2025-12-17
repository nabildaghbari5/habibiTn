import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { RegisterFuturMarieComponent } from './pages/register-futur-marie/register-futur-marie.component';
import { RegisterPrestataireComponent } from './pages/register-prestataire/register-prestataire.component';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    RegisterFuturMarieComponent, 
    RegisterPrestataireComponent,
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    FormsModule
  ]
})
export class AuthModule { }
