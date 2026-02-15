import { LocalisationService } from './../../../services/localisation.service';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-localisation',
  templateUrl: './localisation.component.html',
  styleUrls: ['./localisation.component.scss']
})
export class LocalisationComponent implements OnInit , OnDestroy {
  locationForm!: FormGroup;
  private destroy$ = new Subject<void>();
  constructor(
    private fb: FormBuilder,
    private localisationService: LocalisationService
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadCurrentPrestataireLoc()
  }

    ngOnDestroy(): void {
    // 🚀 Evite les fuites mémoire sur les observables
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    this.locationForm = this.fb.group({
      id:[null],
      address: ['', [Validators.required]],
      postalCode: ['', [Validators.required]],
      city: ['', [Validators.required]],
      region: ['', [Validators.required]]
    });
  }

  private loadCurrentPrestataireLoc(): void {
    this.localisationService.getCurrentPrestataireInfo()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          if (data) this.locationForm.patchValue(data);
        },
        error: (err) => {
          console.error('Erreur lors du chargement des infos prestataire', err);
        }
      });
  }


  onSubmit(): void {
    if (this.locationForm.invalid) {
      this.locationForm.markAllAsTouched();
      return;
    }
    const payload: any = this.locationForm.getRawValue();
    this.locationForm.disable();
    this.localisationService.create(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.locationForm.patchValue(data); // mettre à jour avec ce qui a été renvoyé
        },
        error: (err) => {
          console.error('Erreur lors de la création', err);
        },
        complete: () => this.locationForm.enable()
      });
  }



}
