import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { FaqItem } from '../../models/faqItem';
import { FaqProfileResponse, QuestionWithAnswer } from 'src/app/pages/prestataire/components/Vitrine/model/faq-profile.models';

@Component({
  selector: 'app-vetrine-faq',
  templateUrl: './vetrine-faq.component.html',
  styleUrls: ['./vetrine-faq.component.scss']
})
export class VetrineFaqComponent implements OnInit {

    @Input() faqProfile!: FaqProfileResponse;
  // Liste construite pour le template
    faqItems: FaqItem[] = [];
  constructor() {}

  ngOnInit(): void {
   
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['faqProfile'] && this.faqProfile) {
      this.buildFaqItems();
    }
  }


  private buildFaqItems(): void {
    // Filtrer uniquement les questions ayant une réponse non vide
    const answered = (this.faqProfile.questionsWithAnswers ?? [])
      .filter(q => q.value !== null && q.value !== '');

    this.faqItems = answered.map((q, index) => ({
      id:       index + 1,
      question: q.label,
      answer:   this.formatAnswer(q),
      isOpen:   false
    }));
  }

    // Convertit "true"/"false" en "Oui"/"Non" pour les questions yesno
  private formatAnswer(q: QuestionWithAnswer): string {
    if (q.type === 'yesno') {
      return q.value === 'true' ? 'Oui' : 'Non';
    }
    return q.value ?? '';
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