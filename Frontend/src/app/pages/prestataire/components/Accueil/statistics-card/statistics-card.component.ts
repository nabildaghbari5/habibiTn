import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-statistics-card',
  templateUrl: './statistics-card.component.html',
  styleUrls: ['./statistics-card.component.scss']
})
export class StatisticsCardComponent {
  @Input() icon: string = 'eye'; // 'eye', 'phone', 'clock'
  @Input() value: string = '';
  @Input() label: string = '';
  @Input() subLabel: string = 'sur les 12 derniers mois';

  getIconClass(): string {
    const iconMap: { [key: string]: string } = {
      'eye': 'fas fa-eye',
      'phone': 'fas fa-phone-alt',
      'clock': 'far fa-clock'
    };
    return iconMap[this.icon] || iconMap['eye'];
  }
}
