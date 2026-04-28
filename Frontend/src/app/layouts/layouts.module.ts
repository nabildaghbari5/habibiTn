import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { AuthLayoutComponent } from './auth-layout/auth-layout.component';
import { SharedModule } from '../shared/shared.module';
import { RouterModule } from '@angular/router';
import { ProviderLayoutComponent } from './provider-layout/provider-layout.component';
import { ProviderNavbarComponent } from './provider-layout/components/provider-navbar/provider-navbar.component';
import { NavbarComponent } from './main-layout/components/navbar/navbar.component';
import { FooterComponent } from './main-layout/components/footer/footer.component';
import { UserTypeSelectionComponent } from './main-layout/components/user-type-selection/user-type-selection.component';



@NgModule({
  declarations: [
    MainLayoutComponent,
    AuthLayoutComponent,
    ProviderLayoutComponent,
    ProviderNavbarComponent,
    NavbarComponent,
    FooterComponent,
    UserTypeSelectionComponent, // ✅ indispensable
  ],
  imports: [
    CommonModule,
    RouterModule ,     
    SharedModule 
  ]
})
export class LayoutsModule { }
