import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-vitrine-sidebar',
  templateUrl: './vitrine-sidebar.component.html',
  styleUrls: ['./vitrine-sidebar.component.scss']
})
export class VitrineSidebarComponent {
@Input() rating!: number;
@Input() reviewCount!: number;
@Input()   socials = [
    { icon: 'instagram', label: 'Instagram', href: '#', color: '#E1306C' },
    { icon: 'facebook',  label: 'Facebook',  href: '#', color: '#1877F2' },
    { icon: 'whatsapp', label: 'WhatsApp',  href: '#', color: '#25D366' },
    { icon: 'tiktok',   label: 'TikTok',    href: '#', color: '#000000' },
  ];

@Input() phoneNumber!: string;



  // Phone reveal
  
  // Rating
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



  // Auto-slide interval
  private sliderInterval: any;

  ngOnInit() {
  }

  ngOnDestroy() {
    clearInterval(this.sliderInterval);
  }





  getStarClass(index: number): string {
    if (index < Math.floor(this.rating)) return 'star full';
    if (index < this.rating) return 'star half';
    return 'star empty';
  }

}
