import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-promotions',
  templateUrl: './promotions.component.html',
  styleUrls: ['./promotions.component.scss']
})
export class PromotionsComponent implements OnInit {
  promotionsForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.promotionsForm = this.fb.group({
      discountDescription: [''],
      discountPercentage: [''],
      freebieDescription: ['']
    });
  }

  ngOnInit(): void {
    // Load existing data if available
  }

  onSubmit(): void {
    const formData = this.promotionsForm.value;
    console.log('Promotions Form data:', formData);
    // TODO: Save to backend
  }
}
