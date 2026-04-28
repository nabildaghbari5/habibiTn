import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Role } from 'src/app/core/models/user.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { UserService } from 'src/app/core/services/user/user.service';

interface SubMenuItem {
  label: string;
  link: string;
  icon?: string;
  iconSvg?: string;
}

interface MenuItem {
  label: string;
  link: string;
  submenu?: SubMenuItem[];
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  private readonly MOBILE_BREAKPOINT = 1024;

  menuItems: MenuItem[] = [
    {
      label: 'Mon Mariage',
      link: '#',
      submenu: [
        {
          label: 'Task',
          link: '#',
          iconSvg: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
        },
        {
          label: 'Budget',
          link: '#',
          iconSvg: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
        },


        {
          label: 'Favoris',
          link: '#',
          iconSvg: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
        }
      ]
    },
    {
      label: 'Lieux de Mariage',
      link: '#',
      submenu: [
        {
          label: 'Salle des fetes',
          link: '#',
          iconSvg: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
        },
        {
          label: 'Hotels',
          link: '#',
          iconSvg: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
        },
        {
          label: 'Outdoor',
          link: '#',
          iconSvg: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z'
        },
        {
          label: 'Municipalités',
          link: '#',
          iconSvg: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
        }
      ]
    },
    {
      label: 'Prestataires',
      link: '#',
      submenu: [
        {
          label: 'Photographes',
          link: '#',
          iconSvg: 'M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z'
        },
        {
          label: 'Wedding Cake',
          link: '#',
          iconSvg: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
        },
        {
          label: 'Traiteurs',
          link: '#',
          iconSvg: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4'
        },
        {
          label: 'Musiques',
          link: '#',
          iconSvg: 'M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3'
        },
        {
          label: 'Notaire',
          link: '#',
          iconSvg: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
        },
        {
          label: 'Fleurs & Déco',
          link: '#',
          iconSvg: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
        },
        {
          label: 'Voitures',
          link: '#',
          iconSvg: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4'
        },
        {
          label: 'Sucré',
          link: '#',
          iconSvg: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
        },
        {
          label: 'Salé',
          link: '#',
          iconSvg: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
        },
        {
          label: 'Invitations',
          link: '#',
          iconSvg: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
        },
        {
          label: 'Jus',
          link: '#',
          iconSvg: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z'
        }
      ]
    },
    {
      label: 'Mariée',
      link: '#',
      submenu: [
        {
          label: 'Robes',
          link: '#',
          iconSvg: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
        },
        {
          label: 'Bijoux',
          link: '#',
          iconSvg: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
        },
        {
          label: 'Lingerie',
          link: '#',
          iconSvg: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
        },
        {
          label: 'Soins & Esthétique',
          link: '#',
          iconSvg: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
        },
        {
          label: 'Coiffure & Maquillage',
          link: '#',
          iconSvg: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
        }
      ]
    },
    {
      label: 'Marié',
      link: '#',
      submenu: [
        {
          label: 'Costume',
          link: '#',
          iconSvg: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
        },
        {
          label: 'Coiffure',
          link: '#',
          iconSvg: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
        },
        {
          label: 'Soins & Esthétique',
          link: '#',
          iconSvg: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
        }
      ]
    },
    {
      label: 'Preparatifs',
      link: '#',
      submenu: [
        {
          label: 'Lune de miel',
          link: '#',
          iconSvg: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4'
        },
        {
          label: 'Meubles',
          link: '#',
          iconSvg: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
        },
        {
          label: 'Zhez',
          link: '#',
          iconSvg: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z'
        },
        {
          label: 'Maison',
          link: '#',
          iconSvg: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
        }
      ]
    },
    {
      label: 'Idées',
      link: '#',
      submenu: []
    }
  ];
  userConnected: any
  prestataireId:number|undefined
  isMenuOpen = false; // État du menu 
  mobileMenuOpen = false;
  activeDropdown: number | null = null;
  private hoverTimeout: any = null;
  showUserTypeModal = false;
  actionType: 'connexion' | 'inscription' | null = null;

  constructor(
    private route: Router,
    private userService: UserService,
    private authService: AuthService
  ) { }
  ngOnInit(): void {
  //  this.getConnectedUser();
  }

  getConnectedUser() {
    this.userService.getCurrentUserFromBackend().subscribe({
      next: user => {
        this.userConnected = user;
        if(user.role===Role.PRESTATAIRE){
          this.prestataireId=user?.prestataireProfile?.id
        }
      },
      error: err => console.warn('Impossible de récupérer le user:', err)
    });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
    this.route.navigate(['/auth/login-prestataire']);
    this.authService.logout();
    this.isMenuOpen = false;
  }
  vitrine() {
    this.route.navigate(['/vetrine/prestataire/' , this.prestataireId])
    this.isMenuOpen = false;
  }
  profile(){
    this.route.navigate(['/prestataire/dashboard'])
  }
  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    if (!this.mobileMenuOpen) {
      this.activeDropdown = null;
    }
  }

  toggleDropdown(index: number, event: Event): void {
    event.preventDefault();
    if (this.activeDropdown === index) {
      this.activeDropdown = null;
    } else {
      this.activeDropdown = index;
    }
  }

  onMouseEnter(index: number): void {
    if (window.innerWidth > this.MOBILE_BREAKPOINT) {
      if (this.hoverTimeout) {
        clearTimeout(this.hoverTimeout);
      }
      this.activeDropdown = index;
    }
  }

  onMouseLeave(): void {
    if (window.innerWidth > this.MOBILE_BREAKPOINT) {
      this.hoverTimeout = setTimeout(() => {
        this.activeDropdown = null;
      }, 150);
    }
  }

  closeDropdown(): void {
    this.activeDropdown = null;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.menu-item') && !target.closest('.dropdown-panel')) {
      this.activeDropdown = null;
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(): void {
    if (window.innerWidth > this.MOBILE_BREAKPOINT) {
      this.mobileMenuOpen = false;
    }
  }

  inscriptionPrestataire() {
    this.route.navigate(['auth/prestataire']);
  }

  openInscriptionModal(): void {
    this.actionType = 'inscription';
    this.showUserTypeModal = true;
  }

  openConnexionModal(): void {
    this.actionType = 'connexion';
    this.showUserTypeModal = true;
  }

  closeUserTypeModal(): void {
    this.showUserTypeModal = false;
  }

  onUserTypeSelected(type: 'prestataire' | 'futur-marie'): void {
    this.closeUserTypeModal();

    if (this.actionType === 'connexion') {
      if (type === 'prestataire') {
        this.route.navigate(['/auth/login-prestataire']);
      } else {
        this.route.navigate(['/auth/login-future-marie']);
      }
    }

    if (this.actionType === 'inscription') {
      if (type === 'prestataire') {
        this.route.navigate(['auth/prestataire']);
      } else {
        this.route.navigate(['/auth/futur-marie']);
      }
    }
    this.actionType = null;
  }

}
