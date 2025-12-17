import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { UserTypeSelectionComponent } from './components/user-type-selection/user-type-selection.component';



@NgModule({
  declarations: [
    NavbarComponent,
    FooterComponent,
    UserTypeSelectionComponent 
  ],
  imports: [
    CommonModule
  ],
  exports: [
    NavbarComponent,
    FooterComponent,
    UserTypeSelectionComponent // ✅ indispensable
  ]
})
export class SharedModule { }
