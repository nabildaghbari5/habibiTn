import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { UserTypeSelectionComponent } from './components/user-type-selection/user-type-selection.component';
import { ServicesComponent } from './components/services/services.component';



@NgModule({
  declarations: [
    NavbarComponent,
    FooterComponent,
    UserTypeSelectionComponent,
    ServicesComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    NavbarComponent,
    FooterComponent,
    UserTypeSelectionComponent, // ✅ indispensable
    ServicesComponent
  ]
})
export class SharedModule { }
