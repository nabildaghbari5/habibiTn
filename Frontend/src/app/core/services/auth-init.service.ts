import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthInitService {

  constructor(private authService: AuthService) { }

  init(): Promise<void> {
    return new Promise(resolve => {
      this.authService.refreshToken().subscribe({
        next: () => resolve(),
        error: () => resolve() // même si échec → app démarre
      });
    });
  }
}