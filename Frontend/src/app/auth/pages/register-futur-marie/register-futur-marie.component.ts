import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-futur-marie',
  templateUrl: './register-futur-marie.component.html',
  styleUrls: ['./register-futur-marie.component.scss']
})
export class RegisterFuturMarieComponent {
  formData = {
    fullName: '',
    phoneNumber: '',
    weddingYear: '',
    weddingMonth: '',
    role: 'mariée' // mariée, marié, autres
  };

  months = [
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

  currentYear = new Date().getFullYear();
  years: number[] = [];

  constructor(private router: Router) {
    // Générer les années de l'année actuelle à 5 ans dans le futur
    for (let i = 0; i <= 5; i++) {
      this.years.push(this.currentYear + i);
    }
  }

  selectRole(role: 'mariée' | 'marié' | 'autres'): void {
    this.formData.role = role;
  }

  onSubmit(): void {
    console.log('Formulaire soumis:', this.formData);
    // Ici vous pouvez ajouter la logique de soumission du formulaire
    // Par exemple: this.authService.register(this.formData);
  }

  goToLogin(): void {
    this.router.navigate(['/connexion']);
  }
}

