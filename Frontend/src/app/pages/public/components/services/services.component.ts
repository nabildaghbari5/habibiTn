import { Component } from '@angular/core';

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
  title = 'Trouvez tous les prestataires dont vous avez besoin';
  subtitle = 'Conctez-vous avec des professionnels du mariage chevronnés pour vous aider à donner vie à votre journée';

  serviceCards: ServiceCard[] = [
    {
      id: 1,
      title: 'Lieux de Mariage',
      description: 'Explorez et visitez les lieux de réception les mieux notés pour réserver un espace spécial pour célébrer votre amour.',
      imageUrl: './assets/images/services/lieux-mariage.jpg'
    },
    {
      id: 2,
      title: 'Musiques',
      description: 'Explorez et visitez les lieux de réception les mieux notés pour réserver un espace spécial pour célébrer votre amour.',
      imageUrl: './assets/images/services/musiques.jpg'
    },
    {
      id: 3,
      title: 'Wedding cake',
      description: 'Explorez et visitez les lieux de réception les mieux notés pour réserver un espace spécial pour célébrer votre amour.',
      imageUrl: './assets/images/services/wedding-cake.jpg'
    },
    {
      id: 4,
      title: 'Costume',
      description: 'Explorez et visitez les lieux de réception les mieux notés pour réserver un espace spécial pour célébrer votre amour.',
      imageUrl: './assets/images/services/costume.jpg'
    },
    {
      id: 5,
      title: 'Décoration',
      description: 'Explorez et visitez les lieux de réception les mieux notés pour réserver un espace spécial pour célébrer votre amour.',
      imageUrl: './assets/images/services/decoration.jpg'
    }
  ];

  categoryButtons: CategoryButton[] = [
    { id: 1, label: 'Fleurs de Mariage' },
    { id: 2, label: 'Wedding Cake' },
    { id: 3, label: 'Invitations' },
    { id: 4, label: 'Hammam & Spa' },
    { id: 5, label: 'Cadeaux aux invités' }
  ];

  scrollLeft(): void {
    const container = document.querySelector('.services-cards-container');
    if (container) {
      container.scrollBy({ left: -400, behavior: 'smooth' });
    }
  }

  scrollRight(): void {
    const container = document.querySelector('.services-cards-container');
    if (container) {
      container.scrollBy({ left: 400, behavior: 'smooth' });
    }
  }

  onCategoryClick(category: CategoryButton): void {
    console.log('Category clicked:', category);
    // TODO: Navigate to category page or filter services
  }
}

