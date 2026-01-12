import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Role } from '../../../core/models/user.model';

@Component({
  selector: 'app-login-future-marie',
  templateUrl: './login-future-marie.component.html',
  styleUrls: ['./login-future-marie.component.scss']
})
export class LoginFutureMarieComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.loginForm = this.formBuilder.group({
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const formValue = this.loginForm.value;
    const phoneNumber = '+216' + formValue.phoneNumber.trim();
    
    const authRequest = {
      login: phoneNumber,
      userType: Role.CLIENT
      // password is optional for CLIENT
    };

    this.authService.authenticate(authRequest).subscribe({
      next: (response) => {
        console.log('Connexion réussie:', response);
        // Store token in localStorage or a token service
        if (response.token) {
          localStorage.setItem('user', JSON.stringify({
            id: response.id,
            firstname: response.firstname,
            lastname: response.lastname,
            email: response.email,
            role: response.role
          }));
        }
        this.loading = false;
        // Navigate to appropriate dashboard based on role
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Erreur lors de la connexion:', error);
        this.loading = false;
        this.errorMessage = error.error?.message || 'Une erreur est survenue lors de la connexion. Veuillez réessayer.';
      }
    });
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  goToRegister(): void {
    this.router.navigate(['/auth/futur-marie']);
  }

  goToBusinessAccess(): void {
    this.router.navigate(['/auth/prestataire']);
  }
}
