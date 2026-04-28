import { Component, ElementRef, ViewChild } from '@angular/core';

interface DestinationCard {
  id: number;
  country: string;
  imageUrl: string;
}

@Component({
  selector: 'app-honeymoon-planner',
  templateUrl: './honeymoon-planner.component.html',
  styleUrls: ['./honeymoon-planner.component.scss']
})
export class HoneymoonPlannerComponent {

  @ViewChild('cardsContainer', { static: false }) cardsContainer!: ElementRef;

  destinations: DestinationCard[] = [
    {
      id: 1,
      country: 'Brasil',
      imageUrl: 'assets/images/brazil.jpg',    
    },
    {
      id: 2,
      country: 'Espagne',
      imageUrl: 'assets/images/brazil.jpg',    
    },
    {
      id: 3,
      country: 'Italie',
      imageUrl: 'assets/images/brazil.jpg',    
    },
    {
      id: 4,
      country: 'Thaïlande',
      imageUrl: 'assets/images/brazil.jpg',    
    },
    {
      id: 5,
      country: 'Cuba',
      imageUrl: 'assets/images/brazil.jpg',    
    }
  ]; 

  scrollCards(direction: number) {
    const el = this.cardsContainer?.nativeElement as HTMLElement | undefined;
    if (!el) {
      return;
    }
    const card = el.querySelector('.destination-card') as HTMLElement | null;
    const gap = 20;
    const step = card ? card.offsetWidth + gap : el.clientWidth / 5;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

}
