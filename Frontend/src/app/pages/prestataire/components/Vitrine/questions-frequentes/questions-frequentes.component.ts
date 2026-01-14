import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-questions-frequentes',
  templateUrl: './questions-frequentes.component.html',
  styleUrls: ['./questions-frequentes.component.scss']
})
export class QuestionsFrequentesComponent implements OnInit {
  faqForm: FormGroup;
  
  services = [
    { id: 'coiffure', label: 'Coiffure', checked: false },
    { id: 'esthetique', label: 'Esthétique', checked: false },
    { id: 'soins', label: 'Soins', checked: false },
    { id: 'maquillage', label: 'Maquillage', checked: false },
    { id: 'pedicure', label: 'Pedicure', checked: false },
    { id: 'manicure', label: 'Manicure', checked: false }
  ];

  constructor(private fb: FormBuilder) {
    this.faqForm = this.fb.group({
      minPrice: [''],
      maxPrice: [''],
      contactLeadTime: ['']
    });
  }

  ngOnInit(): void {
    // Load existing data if available
  }

  onServiceChange(serviceId: string, event: any): void {
    const service = this.services.find(s => s.id === serviceId);
    if (service) {
      service.checked = event.target.checked;
    }
  }

  onSubmit(): void {
    const formData = {
      ...this.faqForm.value,
      services: this.services.filter(s => s.checked).map(s => s.id)
    };
    console.log('FAQ Form data:', formData);
    // TODO: Save to backend
  }
}
