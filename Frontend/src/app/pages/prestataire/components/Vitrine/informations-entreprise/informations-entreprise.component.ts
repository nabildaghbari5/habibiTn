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
      contactPerson: ['', [Validators.required]],
      phone1: ['', [Validators.required]],
      phone2: [''],
      website: [''],
      email: ['']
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
    if (this.companyInfoForm.valid) {
      const formData = {
        ...this.companyInfoForm.value,
        description: this.description
      };
      console.log('Form data:', formData);
      // TODO: Save to backend
      // this.showcaseService.saveCompanyInfo(formData).subscribe(...);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.companyInfoForm.controls).forEach(key => {
        this.companyInfoForm.get(key)?.markAsTouched();
      });
    }
  }

  get contactPerson() {
    return this.companyInfoForm.get('contactPerson');
  }

  get phone1() {
    return this.companyInfoForm.get('phone1');
  }
}
