import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { PrestataireRegistrationRequest } from '../../../core/models/user.model';

@Component({
  selector: 'app-register-prestataire',
  templateUrl: './register-prestataire.component.html',
  styleUrls: ['./register-prestataire.component.scss']
})
export class RegisterPrestataireComponent implements OnInit {
  registerForm!: FormGroup;
  loading = false;
  errorMessage = '';

  readonly categories = [
    { "id": "bijoux", "label": "Bijoux" },
    { "id": "coiffure", "label": "Coiffure" },
    { "id": "coiffure_maquillage", "label": "Coiffure & Maquillage" },
    { "id": "costume", "label": "Costume" },
    { "id": "fleurs_deco", "label": "Fleurs & Deco" },
    { "id": "invitation", "label": "Invitation" },
    { "id": "jus", "label": "Jus" },
    { "id": "lieux_mariage", "label": "Lieux de mariage" },
    { "id": "lingerie", "label": "Lingerie" },
    { "id": "lune_de_miel", "label": "Lune de miel" },
    { "id": "meubles", "label": "Meubles" },
    { "id": "musique", "label": "Musique" },
    { "id": "notaire", "label": "Notaire" },
    { "id": "photographe", "label": "Photographe" },
    { "id": "robes", "label": "Robes" },
    { "id": "sale", "label": "Salé" },
    { "id": "soins_esthetique", "label": "Soins & Esthétique" },
    { "id": "sucre", "label": "Sucré" },
    { "id": "traiteur", "label": "Traiteur" },
    { "id": "voiture", "label": "Voiture" },
    { "id": "wedding_cake", "label": "Wedding Cake" },
    { "id": "zhez", "label": "Zhez" }
  ];

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.registerForm = this.formBuilder.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      businessName: ['', [Validators.required, Validators.minLength(2)]],
      category: ['', [Validators.required]]
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  continueWithGmail(): void {
    console.log('Continuer avec Gmail');
    // Ici vous pouvez ajouter la logique d'authentification Google
    // Par exemple: this.authService.signInWithGoogle();
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.markFormGroupTouched(this.registerForm);
      this.errorMessage = 'Veuillez remplir correctement tous les champs obligatoires.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    // Ajouter le préfixe +216 au numéro de téléphone
    const phoneNumber = '+216' + this.registerForm.value.phoneNumber.trim();

    const request: PrestataireRegistrationRequest = {
      fullName: this.registerForm.value.fullName.trim(),
      phoneNumber: phoneNumber,
      email: this.registerForm.value.email.trim().toLowerCase(),
      password: this.registerForm.value.password,
      businessName: this.registerForm.value.businessName.trim(),
      category: this.registerForm.value.category
    };

    this.authService.registerPrestataire(request).subscribe({
      next: (response) => {
        this.loading = false;
        this.router.navigate(['/auth/login-prestataire'], {
          queryParams: { registered: 'true' }
        });
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'Une erreur est survenue lors de l\'inscription. Veuillez réessayer.';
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

  goToLogin(): void {
    this.router.navigate(['/auth/login-prestataire']);
  }
}

