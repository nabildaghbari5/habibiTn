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
    if (this.cardsContainer) {
      this.cardsContainer.nativeElement.scrollBy({
        left: direction * 300,
        behavior: 'smooth'
      });
    }
  }

}
