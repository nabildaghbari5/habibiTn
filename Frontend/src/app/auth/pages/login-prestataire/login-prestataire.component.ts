import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Role } from '../../../core/models/user.model';

@Component({
  selector: 'app-login-prestataire',
  templateUrl: './login-prestataire.component.html',
  styleUrls: ['./login-prestataire.component.scss']
})
export class LoginPrestataireComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.loginForm = this.formBuilder.group({
      emailOrPhone: ['+21623609464', [Validators.required]],
      password: ['123456', [Validators.required]]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  continueWithGmail(): void {
    console.log('Continuer avec Gmail');
    // Ici vous pouvez ajouter la logique d'authentification Google
    // Par exemple: this.authService.signInWithGoogle();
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

    const authRequest = {
      login: formValue.emailOrPhone,
      password: formValue.password,
      userType: Role.PRESTATAIRE
    };

    this.authService.authenticate(authRequest).subscribe({
      next: (response) => {
        console.log('Connexion réussie:', response);
        // Store token in localStorage or a token service
        if (response.token) {
          this.authService.setAccessToken(response.token);
          localStorage.setItem('user', JSON.stringify({
            id: response.id,
            fullName: response.fullName,
            phoneNumber: response.phoneNumber,
            role: response.role
          }));
        }
        this.loading = false;
        // Navigate to appropriate dashboard based on role
        this.router.navigate(['/prestataire/dashboard']);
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
    this.router.navigate(['/auth/prestataire']);
  }
}
