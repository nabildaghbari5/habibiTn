import { Component, ElementRef, ViewChild } from '@angular/core';

interface ServiceCard {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

interface CategoryButton {
  id: number;
  label: string;
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {

  @ViewChild('cardsContainer', { static: false }) cardsContainer!: ElementRef;

  activeCategory: string = 'Coiffure';

  services: any[] = [
    {
      title: 'Coiffure & Beauté',
      description: 'Salons haut de gamme, colorations et soins capillaires d\'exception.',
      icon: '✂',
      gradient: 'linear-gradient(135deg,#3d2525,#6a3a3a)'
    },
    {
      title: 'Photographie',
      description: 'Portraits, mariages et événements avec des artistes reconnus.',
      icon: '◈',
      gradient: 'linear-gradient(135deg,#253d25,#3a6a3a)'
    },
    {
      title: 'Bien-être & Spa',
      description: 'Massages, soins du visage et rituels de détente premium.',
      icon: '♦',
      gradient: 'linear-gradient(135deg,#25253d,#3a3a6a)'
    },
    {
      title: 'Décoration florale',
      description: 'Compositions florales sur mesure pour vos événements.',
      icon: '⚘',
      gradient: 'linear-gradient(135deg,#3d2525,#5a4040)'
    },
    {
      title: 'Traiteur & Chef',
      description: 'Gastronomie sur mesure et expériences culinaires privées.',
      icon: '♚',
      gradient: 'linear-gradient(135deg,#253a3d,#3a5a5d)'
    },
    {
      title: 'Traiteur & Chef',
      description: 'Gastronomie sur mesure et expériences culinaires privées.',
      icon: '♚',
      gradient: 'linear-gradient(135deg,#253a3d,#3a5a5d)'
    },
    {
      title: 'Traiteur & Chef',
      description: 'Gastronomie sur mesure et expériences culinaires privées.',
      icon: '♚',
      gradient: 'linear-gradient(135deg,#253a3d,#3a5a5d)'
    }
  ];

  categories: string[] = [
    'Coiffure',
    'Beauté',
    'Photographie',
    'Bien-être',
    'Événementiel',
    'Traiteur'
  ];

  private readonly cardScrollGapPx = 16;

  scrollCards(dir: number) {
    const el = this.cardsContainer?.nativeElement;
    if (!el) {
      return;
    }
    const card = el.querySelector('.service-card') as HTMLElement | null;
    const step = card ? card.offsetWidth + this.cardScrollGapPx : 320;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  }

  setActive(category: string) {
    this.activeCategory = category;
  }

}

