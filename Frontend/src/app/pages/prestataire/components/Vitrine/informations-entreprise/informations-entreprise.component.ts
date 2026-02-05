import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-informations-entreprise',
  templateUrl: './informations-entreprise.component.html',
  styleUrls: ['./informations-entreprise.component.scss']
})
export class InformationsEntrepriseComponent implements OnInit {
  companyInfoForm: FormGroup;
  description: string = '';
  isBold: boolean = false;
  isItalic: boolean = false;

  constructor(private fb: FormBuilder) {
    this.companyInfoForm = this.fb.group({
      contactPerson: ['', Validators.required],
      phone1: ['', Validators.required],
      phone2: [''],
      website: [''],
      email: ['', [Validators.required, Validators.email]],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Load existing data if available
    // this.loadCompanyInfo();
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

  onSubmit(): void {
    if (this.companyInfoForm.invalid) {
      this.companyInfoForm.markAllAsTouched(); // déclenche l'affichage des erreurs pour tous les champs
      return;
    }
    // Ici : envoyer les données
    console.log(this.companyInfoForm.value);

  }
  onDescriptionInput(event: Event): void {
    const target = event.target as HTMLElement; // 🔑 Cast en HTMLElement
    this.companyInfoForm.get('description')?.setValue(target.innerText);
  }

}
