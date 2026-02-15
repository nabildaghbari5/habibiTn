import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InformationEntrepriseService } from '../../../services/information-entreprise.service';
import { CompanyInfo } from '../model/CompanyInfoModel';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-informations-entreprise',
  templateUrl: './informations-entreprise.component.html',
  styleUrls: ['./informations-entreprise.component.scss']
})
export class InformationsEntrepriseComponent implements OnInit, OnDestroy {
  companyInfoForm!: FormGroup;
  private destroy$ = new Subject<void>();
  description: string = '';
  isBold: boolean = false;
  isItalic: boolean = false;

  constructor(
    private fb: FormBuilder,
    private informationEntrepriseService: InformationEntrepriseService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadCurrentPrestataireInfo();
  }

  ngOnDestroy(): void {
    // 🚀 Evite les fuites mémoire sur les observables
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    this.companyInfoForm = this.fb.group({
      id: [null],
      contactPerson: ['', Validators.required],
      phone1: ['', Validators.required],
      phone2: [''],
      website: [''],
      email: ['', [Validators.required, Validators.email]],
      description: ['', Validators.required]
    });
  }

  private loadCurrentPrestataireInfo(): void {
    this.informationEntrepriseService.getCurrentPrestataireInfo()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: CompanyInfo) => {
          if (data) this.companyInfoForm.patchValue(data);
        },
        error: (err) => {
          console.error('Erreur lors du chargement des infos prestataire', err);
        }
      });
  }



  onSubmit(): void {
    if (this.companyInfoForm.invalid) {
      this.companyInfoForm.markAllAsTouched();
      return;
    }

    const payload: CompanyInfo = this.companyInfoForm.getRawValue();
    this.companyInfoForm.disable();

    this.informationEntrepriseService.create(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.companyInfoForm.patchValue(data); // mettre à jour avec ce qui a été renvoyé
        },
        error: (err) => {
          console.error('Erreur lors de la création', err);
        },
        complete: () => this.companyInfoForm.enable()
      });
  
   }



  toggleBold(): void {
    this.isBold = !this.isBold;
    document.execCommand('bold', false, undefined);
  }

  toggleItalic(): void {
    this.isItalic = !this.isItalic;
    document.execCommand('italic', false, undefined);
  }

  onDescriptionChange(event: any): void {
    this.description = event.target.value;
  }

  onDescriptionInput(event: Event): void {
    const target = event.target as HTMLElement; // 🔑 Cast en HTMLElement
    this.companyInfoForm.get('description')?.setValue(target.innerText);
  }

}
