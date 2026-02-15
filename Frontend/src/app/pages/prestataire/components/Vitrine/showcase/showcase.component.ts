import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { Observable } from 'rxjs';
import { filter } from 'rxjs/operators';
import { UserDto } from 'src/app/core/models/user.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { UserService } from 'src/app/core/services/user/user.service';

interface ShowcaseSection {
  id: string;
  label: string;
  icon: string;
  route: string;
  component: string;
}

@Component({
  selector: 'app-showcase',
  templateUrl: './showcase.component.html',
  styleUrls: ['./showcase.component.scss']
})
export class ShowcaseComponent implements OnInit {

  // Observable pour le user complet
  user$: Observable<UserDto | null>;

  sections: ShowcaseSection[] = [
    {
      id: 'company-info',
      label: 'Informations entreprise',
      icon: './assets/icons/info_entreptise.svg',
      route: 'informations-entreprise',
      component: 'CompanyInfoComponent'
    },
    {
      id: 'faq',
      label: 'Questions fréquentes',
      icon: './assets/icons/Questions_fréquentes_icon.svg',
      route: 'questions-frequentes',
      component: 'FAQComponent'
    },
    {
      id: 'location',
      label: 'Localisation et adresse',
      icon: './assets/icons/info_entreptise.svg',
      route: 'localisation',
      component: 'LocationComponent'
    },
    {
      id: 'media',
      label: 'Photos & Vidéos',
      icon: './assets/icons/info_entreptise.svg',
      route: 'photos-videos',
      component: 'MediaComponent'
    },
    {
      id: 'social',
      label: 'Réseaux Sociaux',
      icon: './assets/icons/info_entreptise.svg',
      route: 'reseaux-sociaux',
      component: 'SocialNetworksComponent'
    },
    {
      id: 'promotions',
      label: 'Promotions',
      icon: './assets/icons/info_entreptise.svg',
      route: 'promotions',
      component: 'PromotionsComponent'
    }
  ];

  activeSection: string = 'company-info';
  companyName: string = 'BEAUTY CENTER';
  progressPercentage: number = 30;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private userService: UserService,
  ) {
    this.user$ = this.userService.userDto$;
  }

  ngOnInit(): void {
    // Synchroniser depuis backend au chargement du composant
    this.userService.getCurrentUserFromBackend().subscribe({
      next: user => console.log('User complet:', user),
      error: err => console.warn('Impossible de récupérer le user:', err)
    });


    // Déterminer la section active depuis l'URL
    this.updateActiveSectionFromRoute();

    // Écouter les changements de route
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateActiveSectionFromRoute();
      });
  }

  updateActiveSectionFromRoute(): void {
    const url = this.router.url;
    const section = this.sections.find(s => url.includes(s.route));
    if (section) {
      this.activeSection = section.id;
    } else if (url.includes('/showcase')) {
      // Si on est sur /showcase sans section spécifique, rediriger vers la première
      this.activeSection = this.sections[0].id;
      this.navigateToSection(this.sections[0].route);
    }
  }

  navigateToSection(route: string): void {
    this.router.navigate([route], { relativeTo: this.route });
  }

  onSectionClick(section: ShowcaseSection): void {
    this.activeSection = section.id;
    this.navigateToSection(section.route);
  }

  isActive(sectionId: string): boolean {
    return this.activeSection === sectionId;
  }

  viewShowcase(): void {
    // Rediriger vers la vue publique de la vitrine
    // TODO: Implémenter la route publique
    console.log('Voir ma Vitrine');
  }
}
