import { Component, OnInit } from '@angular/core';
import { FaqItem } from '../../models/faqItem';

@Component({
  selector: 'app-vetrine-faq',
  templateUrl: './vetrine-faq.component.html',
  styleUrls: ['./vetrine-faq.component.scss']
})
export class VetrineFaqComponent implements OnInit {

  faqItems: FaqItem[] = [];

  constructor() {}

  ngOnInit(): void {
    this.faqItems = [
      {
        id: '01',
        question: 'Comment prendre rendez-vous au salon ?',
        answer: 'Vous pouvez prendre rendez-vous directement en ligne via notre formulaire de réservation, par téléphone au +216 XX XXX XXX, ou en vous rendant au salon. Nous vous recommandons de réserver à l\'avance, notamment pour les coiffures de mariée et les colorations complexes.',
        isOpen: false
      },
      {
        id: '02',
        question: 'Quels sont vos horaires d\'ouverture ?',
        answer: 'Le salon est ouvert du lundi au samedi de 9h à 19h, et le dimanche de 10h à 17h. Pendant les périodes de fête (mariages, Aïd…), des horaires étendus peuvent être proposés sur réservation.',
        isOpen: false
      },
      {
        id: '03',
        question: 'Proposez-vous des forfaits pour les mariées ?',
        answer: 'Oui, nous proposons des forfaits mariée sur mesure incluant essai coiffure, séance beauté le jour J, et accompagnement des demoiselles d\'honneur. Contactez-nous pour un devis personnalisé.',
        isOpen: false
      },
      {
        id: '04',
        question: 'Quels modes de paiement acceptez-vous ?',
        answer: 'Nous acceptons les paiements en espèces, par carte bancaire (Visa, Mastercard) et par virement. Un acompte de 30% est demandé pour les réservations de coiffure de mariée.',
        isOpen: false
      },
      {
        id: '05',
        question: 'Vos produits sont-ils adaptés aux cheveux sensibles ?',
        answer: 'Absolument. Nous travaillons exclusivement avec des marques professionnelles certifiées. Avant chaque prestation chimique (coloration, lissage…), un test d\'allergie est réalisé sur demande. N\'hésitez pas à nous informer de vos sensibilités.',
        isOpen: false
      }
    ];
  }

  toggleFaq(item: FaqItem): void {
    // Fermer toutes les autres questions
    this.faqItems.forEach(f => {
      if (f !== item) f.isOpen = false;
    });

    // Ouvrir/fermer celle cliquée
    item.isOpen = !item.isOpen;
  }
}