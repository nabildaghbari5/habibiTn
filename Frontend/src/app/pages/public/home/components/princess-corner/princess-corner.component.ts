import { Component, ElementRef, ViewChild } from '@angular/core';

interface CategoryCard {
  id: number;
  title: string;
  imageUrl: string;
}

@Component({
  selector: 'app-princess-corner',
  templateUrl: './princess-corner.component.html',
  styleUrls: ['./princess-corner.component.scss']
})
export class PrincessCornerComponent {

  @ViewChild('cardsContainer', { static: false }) cardsContainer!: ElementRef;

  categories: CategoryCard[] = [
    {
      id: 1,
      title: 'Robe',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 2,
      title: 'Bijoux',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 3,
      title: 'Coiffure',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 4,
      title: 'Maquillage',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 5,
      title: 'Soins',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 5,
      title: 'Soins',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 5,
      title: 'Soins',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 5,
      title: 'Soins',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 5,
      title: 'Soins',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 5,
      title: 'Soins',
      imageUrl: 'assets/images/member.png',
    },
    {
      id: 5,
      title: 'Soins',
      imageUrl: 'assets/images/member.png',
    }
  ];

  /** Aligné avec `$category-card-gap` dans princess-corner.component.scss */
  private readonly cardScrollGapPx = 20;

  scrollCards(direction: number) {
    const el = this.cardsContainer?.nativeElement as HTMLElement | undefined;
    if (!el) {
      return;
    }
    const card = el.querySelector('.category-card') as HTMLElement | null;
    const step = card ? card.offsetWidth + this.cardScrollGapPx : 280;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

}
