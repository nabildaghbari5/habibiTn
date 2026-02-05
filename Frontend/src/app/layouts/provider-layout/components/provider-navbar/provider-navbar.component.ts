import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ConnectedUser } from 'src/app/core/models/user.model';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-provider-navbar',
  templateUrl: './provider-navbar.component.html',
  styleUrls: ['./provider-navbar.component.scss']
})
export class ProviderNavbarComponent implements OnInit {
  isMenuOpen = false; // État du menu 

  @Input() progressPercentage: number = 30;

  user$ = this.authService.user$; // Observable

  constructor(private route: Router, private authService: AuthService) { }

  ngOnInit(): void {

  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
    this.route.navigate(['/auth/login-prestataire']);
    localStorage.clear();
    this.isMenuOpen = false;
  }
}
