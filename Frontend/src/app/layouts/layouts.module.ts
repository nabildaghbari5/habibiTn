import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { AuthLayoutComponent } from './auth-layout/auth-layout.component';
import { SharedModule } from '../shared/shared.module';
import { RouterModule } from '@angular/router';
import { ProviderLayoutComponent } from './provider-layout/provider-layout.component';
import { ProviderNavbarComponent } from './provider-layout/components/provider-navbar/provider-navbar.component';



@NgModule({
  declarations: [
    MainLayoutComponent,
    AuthLayoutComponent,
    ProviderLayoutComponent,
    ProviderNavbarComponent
  ],
  imports: [
    CommonModule,
    RouterModule ,     
    SharedModule 
  ]
})
export class LayoutsModule { }
