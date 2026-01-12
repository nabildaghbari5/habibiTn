import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ClientRegistrationRequest, ClientRole } from '../../../core/models/user.model';

interface MonthOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-register-futur-marie',
  templateUrl: './register-futur-marie.component.html',
  styleUrls: ['./register-futur-marie.component.scss']
})
export class RegisterFuturMarieComponent implements OnInit {
  registerForm!: FormGroup;
  loading = false;
  errorMessage = '';

  readonly months: MonthOption[] = [
    { value: '01', label: 'Janvier' },
    { value: '02', label: 'Février' },
    { value: '03', label: 'Mars' },
    { value: '04', label: 'Avril' },
    { value: '05', label: 'Mai' },
    { value: '06', label: 'Juin' },
    { value: '07', label: 'Juillet' },
    { value: '08', label: 'Août' },
    { value: '09', label: 'Septembre' },
    { value: '10', label: 'Octobre' },
    { value: '11', label: 'Novembre' },
    { value: '12', label: 'Décembre' }
  ];

  readonly currentYear = new Date().getFullYear();
  readonly years: number[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    // Générer les années de l'année actuelle à 5 ans dans le futur
    for (let i = 0; i <= 5; i++) {
      this.years.push(this.currentYear + i);
    }
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.registerForm = this.formBuilder.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      weddingYear: [null],
      weddingMonth: [null],
      role: ['mariée', [Validators.required]]
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  selectRole(role: 'MARIEE' | 'MARIE' | 'AUTRES'): void {
    this.registerForm.patchValue({ role });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.markFormGroupTouched(this.registerForm);
      this.errorMessage = 'Veuillez remplir correctement tous les champs obligatoires.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const formValue = this.registerForm.value;
    const clientRole = this.mapRoleToClientRole(formValue.role);

    // Ajouter le préfixe +216 au numéro de téléphone
    const phoneNumber = '+216' + formValue.phoneNumber.trim();

    const request: ClientRegistrationRequest = {
      fullName: formValue.fullName.trim(),
      phoneNumber: phoneNumber,
      weddingYear: formValue.weddingYear ? Number(formValue.weddingYear) : undefined,
      weddingMonth: formValue.weddingMonth ? Number(formValue.weddingMonth) : undefined,
      clientRole: clientRole
    };

    this.authService.registerClient(request).subscribe({
      next: (response) => {
        console.log('Inscription réussie:', response);
        this.loading = false;
        this.router.navigate(['/auth/login-future-marie'], { 
          queryParams: { registered: 'true' } 
        });
      },
      error: (error) => {
        console.error('Erreur lors de l\'inscription:', error);
        this.loading = false;
        this.errorMessage = error.error?.message || 'Une erreur est survenue lors de l\'inscription. Veuillez réessayer.';
      }
    });
  }

  private mapRoleToClientRole(role: string): ClientRole {
    const roleMap: Record<string, ClientRole> = {
      'mariée': ClientRole.MARIEE,
      'marié': ClientRole.MARIE,
      'autres': ClientRole.AUTRES
    };
    return roleMap[role] || ClientRole.MARIEE;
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
    this.router.navigate(['/auth/login-future-marie']);
  }
}

