import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-vetrine-prestataire',
  templateUrl: './vetrine-prestataire.component.html',
  styleUrls: ['./vetrine-prestataire.component.scss']
})
export class VetrinePrestataireComponent implements OnInit, OnDestroy {
  // Slider
  currentSlide = 0;
  slides = [
    { url: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80', alt: 'Salon 1' },
    { url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80', alt: 'Salon 2' },
    { url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80', alt: 'Salon 3' },
  ];

  // Phone reveal
  phoneRevealed = false;
  phoneNumber = '+216 71 234 567';
  
  // Rating
  rating = 3.9;
  reviewCount = 18;
  stars = [1, 2, 3, 4, 5];

  // Sticky panel visibility
  isMobileMenuOpen = false;

  // Services list
  services = [
    'Diététique et nutrition',
    'Conseil en image',
    'Quels services proposez-vous ?',
    'Coiffure pour mariées',
    'Coloration & Balayage',
    'Soins capillaires premium',
    'Extensions cheveux',
    'Coupe & Styling homme'
  ];

  // Social links (placeholder hrefs)
  socials = [
    { icon: 'instagram', label: 'Instagram', href: '#', color: '#E1306C' },
    { icon: 'facebook',  label: 'Facebook',  href: '#', color: '#1877F2' },
    { icon: 'whatsapp', label: 'WhatsApp',  href: '#', color: '#25D366' },
    { icon: 'tiktok',   label: 'TikTok',    href: '#', color: '#000000' },
  ];

  // Auto-slide interval
  private sliderInterval: any;

  ngOnInit() {
    this.sliderInterval = setInterval(() => this.nextSlide(), 4500);
  }

  ngOnDestroy() {
    clearInterval(this.sliderInterval);
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.resetInterval();
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  goToSlide(i: number) {
    this.currentSlide = i;
    this.resetInterval();
  }

  resetInterval() {
    clearInterval(this.sliderInterval);
    this.sliderInterval = setInterval(() => this.nextSlide(), 4500);
  }

  getStarClass(index: number): string {
    if (index < Math.floor(this.rating)) return 'star full';
    if (index < this.rating) return 'star half';
    return 'star empty';
  }

  revealPhone() {
    this.phoneRevealed = true;
  }
}
