import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { SocialService } from '../../../services/social.service';

@Component({
  selector: 'app-reseaux-sociaux',
  templateUrl: './reseaux-sociaux.component.html',
  styleUrls: ['./reseaux-sociaux.component.scss']
})
export class ReseauxSociauxComponent implements OnInit, OnDestroy {
  socialForm!: FormGroup;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private socialService: SocialService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCurrentSocialData();
  }

  private initForm(): void {
    this.socialForm = this.fb.group({
      facebook: [''],
      instagram: [''],
      youtube: [''],
      tiktok: ['']
    });
  }

  private loadCurrentSocialData(): void {
    this.socialService.getCurrentPrestataireSocial()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          if (data) this.socialForm.patchValue(data);
        },
        error: (err) => {
          console.error('Erreur lors du chargement des réseaux sociaux', err);
        }
      });
  }

  onSubmit(): void {
    if (this.socialForm.invalid) {
      this.socialForm.markAllAsTouched();
      return;
    }

    const payload = this.socialForm.getRawValue();
    this.socialForm.disable();

    this.socialService.create(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.socialForm.patchValue(data); // update si le backend renvoie quelque chose
        },
        error: (err) => {
          console.error('Erreur lors de la sauvegarde des réseaux sociaux', err);
        },
        complete: () => this.socialForm.enable()
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
