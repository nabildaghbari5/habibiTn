import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PromotionsService } from '../../../services/promotions.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-promotions',
  templateUrl: './promotions.component.html',
  styleUrls: ['./promotions.component.scss']
})
export class PromotionsComponent implements OnInit, OnDestroy {

  promotionsForm!: FormGroup;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private promotionsService: PromotionsService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCurrentPromotion();
  }

  private initForm(): void {
    this.promotionsForm = this.fb.group({
      id:[null],
      discountDescription: ['', [Validators.required]],
      discountPercentage: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
      description: ['', [Validators.required]]
    });
  }

  private loadCurrentPromotion(): void {
    this.promotionsService.getCurrentPromotion()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          if (data) {
            this.promotionsForm.patchValue(data);
          }
        },
        error: (err) => {
          console.error('Erreur lors du chargement des promotions', err);
        }
      });
  }

  onSubmit(): void {

    if (this.promotionsForm.invalid) {
      this.promotionsForm.markAllAsTouched();
      return;
    }

    const payload = this.promotionsForm.getRawValue();
    this.promotionsForm.disable();

    this.promotionsService.create(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (data) {
            this.promotionsForm.patchValue(data);
          }
        },
        error: (err) => {
          console.error('Erreur lors de la sauvegarde des promotions', err);
        },
        complete: () => {
          this.promotionsForm.enable();
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
