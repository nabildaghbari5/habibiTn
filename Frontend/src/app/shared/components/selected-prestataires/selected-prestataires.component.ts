import { Component, ElementRef, Input, ViewChild } from '@angular/core';

interface Provider {
  id: number;
  name: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  location: string;
  price: number;
  isFavorite: boolean;
  isPremium: boolean;
}

interface Category {
  id: number;
  label: string;
}

@Component({
  selector: 'app-selected-prestataires',
  templateUrl: './selected-prestataires.component.html',
  styleUrls: ['./selected-prestataires.component.scss']
})
export class SelectedPrestatairesComponent {

  @Input() title: string = 'Prestataires choisis';
  @Input() subtitle: string = 'Découvrez les prestataires que nous avons sélectionnés pour la qualité de leurs services et leur fiabilité.';
  @Input() showCategories: boolean = true;
  @Input() showPalanificationCta: boolean = false;
  @Input() showPrice: boolean = true;
  @Input() showPromotion: boolean = false;
  @Input() palanificationCtaText:string='ccc'
  @Input() categories: Category[] = [
    { id: 1, label: 'Fleurs de Mariage' },
    { id: 2, label: 'Wedding Cake' },
    { id: 3, label: 'Invitations' },
    { id: 4, label: 'Hammam & Spa' },
    { id: 5, label: 'Cadeaux aux invités' },
    { id: 6, label: 'Cadeaux aux invités' }
  ];

  @ViewChild('cardsContainer', { static: false }) cardsContainer!: ElementRef;

  providers: Provider[] = [
    {
      id: 1,
      name: 'Golden Coiffeur',
      imageUrl: 'assets/images/member.png',
      rating: 3.9,
      reviewCount: 18,
      location: 'Ariana, Manzah 6',
      price: 150,
      isFavorite: true,
      isPremium: true
    },
    {
      id: 2,
      name: 'Barber chop',
        imageUrl: 'assets/images/member.png',
      rating: 3.9,
      reviewCount: 18,
      location: 'Tunis, Centre ville',
      price: 150,
      isFavorite: false,
      isPremium: true
    },
    {
      id: 3,
      name: 'Fleuriste Shop',
      imageUrl: 'assets/images/member.png',
      rating: 3.9,
      reviewCount: 18,
      location: 'Tunis, Centre ville',
      price: 150,
      isFavorite: false,
      isPremium: true
    },
    {
      id: 4,
      name: 'Photographes',
      imageUrl: 'assets/images/member.png',
      rating: 3.9,
      reviewCount: 18,
      location: 'Tunis, Centre ville',
      price: 150,
      isFavorite: false,
      isPremium: true
    },
    {
      id: 5,
      name: 'Traiteurs Tunis',
      imageUrl: 'assets/images/member.png',
      rating: 3.9,
      reviewCount: 18,
      location: 'Tunis, Centre ville',
      price: 150,
      isFavorite: false,
      isPremium: true
    },
    {
      id: 5,
      name: 'Traiteurs Tunis',
      imageUrl: 'assets/images/member.png',
      rating: 3.9,
      reviewCount: 18,
      location: 'Tunis, Centre ville',
      price: 150,
      isFavorite: false,
      isPremium: true
    },
    {
      id: 5,
      name: 'Traiteurs Tunis',
      imageUrl: 'assets/images/member.png',
      rating: 3.9,
      reviewCount: 18,
      location: 'Tunis, Centre ville',
      price: 150,
      isFavorite: false,
      isPremium: true
    }
  ];


  /** Doit rester aligné avec `$providers-card-gap` dans selected-prestataires.component.scss */
  private readonly cardScrollGapPx = 20;

  scrollCards(dir: number) {
    const el = this.cardsContainer?.nativeElement;
    if (!el) {
      return;
    }
    const card = el.querySelector('.provider-card') as HTMLElement | null;
    const step = card ? card.offsetWidth + this.cardScrollGapPx : 320;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  }

  toggleFavorite(provider: Provider) {
    provider.isFavorite = !provider.isFavorite;
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i + 1);
  }

  isStarFilled(starIndex: number, rating: number): boolean {
    return starIndex <= Math.round(rating);
  }

}
