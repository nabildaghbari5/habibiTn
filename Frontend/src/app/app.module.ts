import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { FooterComponent } from './components/footer/footer.component';
import { UserTypeSelectionComponent } from './components/user-type-selection/user-type-selection.component';
import { RegisterFuturMarieComponent } from './components/register-futur-marie/register-futur-marie.component';
import { RegisterPrestataireComponent } from './components/register-prestataire/register-prestataire.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HeroComponent,
    FooterComponent,
    UserTypeSelectionComponent,
    RegisterFuturMarieComponent,
    RegisterPrestataireComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})  
export class AppModule { }
