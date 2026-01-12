import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AuthRoutingModule } from './auth-routing.module';
import { RegisterFuturMarieComponent } from './pages/register-futur-marie/register-futur-marie.component';
import { RegisterPrestataireComponent } from './pages/register-prestataire/register-prestataire.component';
import { SharedModule } from '../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { LoginFutureMarieComponent } from './pages/login-future-marie/login-future-marie.component';
import { LoginPrestataireComponent } from './pages/login-prestataire/login-prestataire.component';


@NgModule({
  declarations: [
    RegisterFuturMarieComponent, 
    RegisterPrestataireComponent, LoginFutureMarieComponent, LoginPrestataireComponent,
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    FormsModule,
    ReactiveFormsModule, 
    NgSelectModule
  ]
})
export class AuthModule { }
