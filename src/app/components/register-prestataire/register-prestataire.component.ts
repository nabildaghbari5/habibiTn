import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-prestataire',
  templateUrl: './register-prestataire.component.html',
  styleUrls: ['./register-prestataire.component.scss']
})
export class RegisterPrestataireComponent {
  formData = {
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    businessName: '',
    category: ''
  };

  categories = [
    'Photographes',
    'Wedding Cake',
    'Traiteurs',
    'Musiques',
    'Notaire',
    'Fleurs & Déco',
    'Voitures',
    'Sucré',
    'Salé',
    'Invitations',
    'Jus',
    'Robes',
    'Bijoux',
    'Lingerie',
    'Soins & Esthétique',
    'Coiffure & Maquillage',
    'Costume',
    'Coiffure',
    'Salle des fetes',
    'Hotels',
    'Outdoor',
    'Municipalités'
  ];

  constructor(private router: Router) {}

  continueWithGmail(): void {
    console.log('Continuer avec Gmail');
    // Ici vous pouvez ajouter la logique d'authentification Google
    // Par exemple: this.authService.signInWithGoogle();
  }

  onSubmit(): void {
    console.log('Formulaire soumis:', this.formData);
    // Ici vous pouvez ajouter la logique de soumission du formulaire
    // Par exemple: this.authService.registerPrestataire(this.formData);
  }

  goToLogin(): void {
    this.router.navigate(['/connexion']);
  }
}

