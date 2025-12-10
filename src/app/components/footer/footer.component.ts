import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  navigationLinks = [
    { label: 'Mon Mariage', href: '#' },
    { label: 'Lieux de Mariage', href: '#' },
    { label: 'Prestataires', href: '#' },
    { label: 'Marié', href: '#' },
    { label: 'Marié', href: '#' },
    { label: 'Preparatifs', href: '#' },
    { label: 'Idées', href: '#' }
  ];

  socialLinks = [
    { icon: 'instagram', label: 'Instagram', href: '#' },
    { icon: 'facebook', label: 'Facebook', href: '#' },
    { icon: 'whatsapp', label: 'WhatsApp', href: '#' },
    { icon: 'tiktok', label: 'TikTok', href: '#' }
  ];

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getCurrentYear(): number {
    return new Date().getFullYear();
  }
}
