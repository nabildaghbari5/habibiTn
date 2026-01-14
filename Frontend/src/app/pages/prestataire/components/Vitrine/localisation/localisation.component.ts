import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-localisation',
  templateUrl: './localisation.component.html',
  styleUrls: ['./localisation.component.scss']
})
export class LocalisationComponent implements OnInit {
  locationForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.locationForm = this.fb.group({
      address: [''],
      postalCode: ['', [Validators.required]],
      city: ['', [Validators.required]],
      region: ['']
    });
  }

  ngOnInit(): void {
    // Load existing data if available
  }

  onSubmit(): void {
    if (this.locationForm.valid) {
      const formData = this.locationForm.value;
      console.log('Location Form data:', formData);
      // TODO: Save to backend
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.locationForm.controls).forEach(key => {
        this.locationForm.get(key)?.markAsTouched();
      });
    }
  }

  get postalCode() {
    return this.locationForm.get('postalCode');
  }

  get city() {
    return this.locationForm.get('city');
  }
}
