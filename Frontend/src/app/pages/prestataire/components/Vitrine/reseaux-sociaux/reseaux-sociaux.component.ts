import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-reseaux-sociaux',
  templateUrl: './reseaux-sociaux.component.html',
  styleUrls: ['./reseaux-sociaux.component.scss']
})
export class ReseauxSociauxComponent implements OnInit {
  socialForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.socialForm = this.fb.group({
      facebook: [''],
      instagram: [''],
      youtube: [''],
      tiktok: ['']
    });
  }

  ngOnInit(): void {
    // Load existing data if available
  }

  onSubmit(): void {
    const formData = this.socialForm.value;
    console.log('Social Media Form data:', formData);
    // TODO: Save to backend
  }
}
