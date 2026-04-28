import { Component, EventEmitter, Output, HostListener, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-user-type-selection',
  templateUrl: './user-type-selection.component.html',
  styleUrls: ['./user-type-selection.component.scss']
})
export class UserTypeSelectionComponent implements OnInit, OnDestroy {
  @Output() close = new EventEmitter<void>();
  @Output() userTypeSelected = new EventEmitter<'prestataire' | 'futur-marie'>();

  isVisible = false;

  ngOnInit(): void {
    // Petit délai pour l'animation
    setTimeout(() => {
      this.isVisible = true;
      document.body.style.overflow = 'hidden';
    }, 10);
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  hide(): void {
    this.isVisible = false;
    document.body.style.overflow = '';
    setTimeout(() => {
      this.close.emit();
    }, 300); // Attendre la fin de l'animation
  }

  selectUserType(type: 'prestataire' | 'futur-marie'): void {
    this.userTypeSelected.emit(type);
    this.hide();
  }

  @HostListener('document:keydown.escape', ['$event'])
  onEscapeKey(event: KeyboardEvent): void {
    if (this.isVisible) {
      this.hide();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.hide();
    }
  }
}

