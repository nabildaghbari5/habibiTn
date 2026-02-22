import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  bookingForm!: FormGroup;  
  
  services = [
    { id: 's1', name: 'قص شعر', price: 15 },
    { id: 's2', name: 'حلاقة ذقن', price: 10 },
    { id: 's3', name: 'باك كامل', price: 25 },
  ];

  availableDays = [
    { id: 'd1', dayName: 'الإثنين', dayNum: '23', date: '2023-10-23' },
    { id: 'd2', dayName: 'الثلاثاء', dayNum: '24', date: '2023-10-24' },
    // تضاف بقية الأيام ديناميكياً
  ];
  availableSlots = ['10:00', '11:00', '14:30', '15:30', '17:00'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.bookingForm = this.fb.group({
      serviceId: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      customerName: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern('^[2459][0-9]{7}$')]] 
      // Validation لرقم الهاتف التونسي (يبدأ بـ 2,4,5,9 ويتكون من 8 أرقام)
    });
  }
  onSubmit() {
    if (this.bookingForm.valid) {
      console.log('Booking Data:', this.bookingForm.value);
      alert('تم استلام حجزك بنجاح! ستصلك إرسالية قصيرة للتأكيد.');
    }
  }
}
